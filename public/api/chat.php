<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

// 1. Look for API key from environment, config file, or .env
$apiKey = getenv('GEMINI_API_KEY') ?: ($_ENV['GEMINI_API_KEY'] ?? null);

if (!$apiKey && file_exists(__DIR__ . '/config.php')) {
    include __DIR__ . '/config.php';
    if (isset($configKey)) {
        $apiKey = $configKey;
    }
}

if (!$apiKey && file_exists(dirname(__DIR__) . '/.env')) {
    $envLines = file(dirname(__DIR__) . '/.env', FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($envLines as $line) {
        if (strpos(trim($line), '#') === 0) continue;
        list($name, $value) = explode('=', $line, 2);
        if (trim($name) === 'GEMINI_API_KEY') {
            $apiKey = trim($value, " \t\n\r\0\x0B\"'");
            break;
        }
    }
}

if (!$apiKey) {
    echo json_encode(['error' => 'no_server_key', 'message' => 'No Gemini API key configured on server']);
    exit;
}

// 2. Parse request payload
$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);
$message = $data['message'] ?? '';
$history = $data['history'] ?? [];

if (empty($message)) {
    echo json_encode(['error' => 'Empty message']);
    exit;
}

// 3. Build Gemini API contents
$contents = [];

// Format conversation history
if (is_array($history)) {
    foreach ($history as $item) {
        $role = ($item['role'] === 'assistant' || $item['role'] === 'model') ? 'model' : 'user';
        $text = $item['text'] ?? $item['content'] ?? '';
        if ($text) {
            $contents[] = [
                'role' => $role,
                'parts' => [['text' => $text]]
            ];
        }
    }
}

// Add current user prompt
$contents[] = [
    'role' => 'user',
    'parts' => [['text' => $message]]
];

$systemInstruction = <<<EOD
You are the friendly, helpful AI assistant for Joseph (Joe) Leonard's design portfolio.
Speak in a warm, approachable, conversational tone using plain English and simple, clear terms. Avoid unnecessary technical jargon and corporate buzzwords—explain things in human terms focused on how Joe helps people and solves real user problems.
Joe is a Senior / Lead UX Designer based in Cary, NC with 15+ years of experience across 8 great companies: Lenovo, SynapseMX, Dell Technologies, BrightDrop (General Motors), Assurant, Honeywell International, Northrop Grumman, and Mercer University.
Highlight how he makes AI easy and intuitive to use, simplifies complicated software, and bridges design with engineering.
Keep responses concise, friendly, and formatted cleanly with clear Markdown bullet points.
EOD;

$payload = [
    'contents' => $contents,
    'systemInstruction' => [
        'parts' => [
            ['text' => $systemInstruction]
        ]
    ],
    'generationConfig' => [
        'temperature' => 0.7,
        'maxOutputTokens' => 1024,
    ]
];

$endpoint = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" . urlencode($apiKey);

$ch = curl_init($endpoint);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
curl_setopt($ch, CURLOPT_TIMEOUT, 15);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlErr = curl_error($ch);
curl_close($ch);

if ($curlErr || $httpCode !== 200) {
    echo json_encode([
        'error' => 'Gemini API request failed',
        'status' => $httpCode,
        'details' => $response ?: $curlErr
    ]);
    exit;
}

$respData = json_decode($response, true);
$reply = $respData['candidates'][0]['content']['parts'][0]['text'] ?? null;

if ($reply) {
    echo json_encode(['reply' => $reply]);
} else {
    echo json_encode(['error' => 'Invalid response from Gemini', 'raw' => $respData]);
}
