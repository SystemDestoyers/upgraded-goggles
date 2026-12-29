<?php
return [
    'paths' => ['api/*'],
    'allowed_methods' => ['GET', 'POST'],
    'allowed_origins' => array_filter([env('FRONTEND_URL', 'http://localhost:3000'), 'https://www.byteon.sa', 'https://byteon.sa']),
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['Content-Type', 'Accept'],
    'exposed_headers' => [], 'max_age' => 3600, 'supports_credentials' => false,
];
