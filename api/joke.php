<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

$jokes = [
    'My code has no bugs. It only develops random features.',
    'I changed one line and fixed 12 bugs. 14 new bugs joined the chat.',
    'The server is not down. It is meditating.',
    'Works on my machine is my favorite deployment strategy.',
    'I dream in JSON and wake up in stack traces.'
];

$joke = $jokes[array_rand($jokes)];

echo json_encode([
    'joke' => $joke,
    'timestamp' => date(DATE_ATOM)
], JSON_UNESCAPED_SLASHES);
