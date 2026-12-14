/**
 * One-shot local FTP sync of dist/ → Hostinger.
 * Requires env vars: FTP_SERVER, FTP_USERNAME, FTP_PASSWORD, FTP_SERVER_DIR
 * Prefer CI (push to main) for day-to-day deploys.
 */
import { readdir, readFile, stat } from 'node:fs/promises'
import { join, relative, posix } from 'node:path'
import { createConnection } from 'node:net'
import { createHash } from 'node:crypto'

const required = ['FTP_SERVER', 'FTP_USERNAME', 'FTP_PASSWORD', 'FTP_SERVER_DIR']
for (const key of required) {
  if (!process.env[key]) {
    console.error(`Missing ${key}. Set FTP_* env vars (same names as GitHub Secrets).`)
    process.exit(1)
  }
}

const server = process.env.FTP_SERVER
const username = process.env.FTP_USERNAME
const password = process.env.FTP_PASSWORD
const serverDir = process.env.FTP_SERVER_DIR.replace(/\\/g, '/').replace(/\/?$/, '/')
const localRoot = join(process.cwd(), 'dist')
const port = Number(process.env.FTP_PORT || 21)

async function collectFiles(dir) {
  const out = []
  for (const name of await readdir(dir)) {
    const full = join(dir, name)
    const s = await stat(full)
    if (s.isDirectory()) out.push(...(await collectFiles(full)))
    else out.push(full)
  }
  return out
}

function ftpClient() {
  return new Promise((resolve, reject) => {
    const socket = createConnection({ host: server, port })
    let buffer = ''
    const waiters = []

    socket.setEncoding('utf8')
    socket.on('data', (chunk) => {
      buffer += chunk
      while (true) {
        const idx = buffer.indexOf('\r\n')
        if (idx === -1) break
        const line = buffer.slice(0, idx)
        buffer = buffer.slice(idx + 2)
        if (/^\d{3} /.test(line) && waiters.length) waiters.shift()(line)
      }
    })
    socket.on('error', reject)

    const read = () =>
      new Promise((res) => {
        waiters.push(res)
      })

    const send = async (cmd) => {
      socket.write(cmd + '\r\n')
      return read()
    }

    read().then(async (greeting) => {
      if (!greeting.startsWith('220')) return reject(new Error(greeting))
      resolve({ send, socket, read })
    })
  })
}

async function openData(ctrl, pasvLine) {
  const m = /\((\d+),(\d+),(\d+),(\d+),(\d+),(\d+)\)/.exec(pasvLine)
  if (!m) throw new Error(`Bad PASV: ${pasvLine}`)
  const host = `${m[1]}.${m[2]}.${m[3]}.${m[4]}`
  const p = Number(m[5]) * 256 + Number(m[6])
  return new Promise((resolve, reject) => {
    const data = createConnection({ host, port: p }, () => resolve(data))
    data.on('error', reject)
  })
}

async function ensureDir(ctrl, remotePath) {
  const parts = remotePath.replace(/\/$/, '').split('/').filter(Boolean)
  let cur = ''
  for (const part of parts) {
    cur += `/${part}`
    const res = await ctrl.send(`MKD ${cur}`)
    // 257 created, 550 exists/fail — ignore either for idempotency
    if (!res.startsWith('257') && !res.startsWith('550') && !res.startsWith('521')) {
      // continue; some hosts reject MKD on existing with other codes
    }
  }
}

async function main() {
  const files = await collectFiles(localRoot)
  if (!files.length) {
    console.error('dist/ is empty. Run npm run build first.')
    process.exit(1)
  }

  console.log(`Uploading ${files.length} files to ${server}:${serverDir}`)
  const ctrl = await ftpClient()
  let res = await ctrl.send(`USER ${username}`)
  if (!res.startsWith('331') && !res.startsWith('230')) throw new Error(res)
  if (!res.startsWith('230')) {
    res = await ctrl.send(`PASS ${password}`)
    if (!res.startsWith('230')) throw new Error('FTP login failed')
  }
  await ctrl.send('TYPE I')
  await ensureDir(ctrl, serverDir.replace(/\/$/, ''))

  for (const file of files) {
    const rel = relative(localRoot, file).split(/[/\\]/).join('/')
    const remote = posix.join(serverDir, rel)
    const remoteParent = posix.dirname(remote)
    await ensureDir(ctrl, remoteParent)

    const pasv = await ctrl.send('PASV')
    if (!pasv.startsWith('227')) throw new Error(pasv)
    const data = await openData(ctrl, pasv)
    const body = await readFile(file)
    const putPromise = new Promise((resolve, reject) => {
      data.on('error', reject)
      data.on('close', resolve)
      data.end(body)
    })
    res = await ctrl.send(`STOR ${remote}`)
    if (!res.startsWith('150') && !res.startsWith('125')) throw new Error(`${rel}: ${res}`)
    await putPromise
    res = await ctrl.read()
    if (!res.startsWith('226') && !res.startsWith('250')) throw new Error(`${rel}: ${res}`)
    const hash = createHash('md5').update(body).digest('hex').slice(0, 8)
    console.log(`OK ${rel} (${body.length}b ${hash})`)
  }

  await ctrl.send('QUIT')
  ctrl.socket.end()
  console.log('Hostinger sync complete.')
}

main().catch((err) => {
  console.error(err.message || err)
  process.exit(1)
})
