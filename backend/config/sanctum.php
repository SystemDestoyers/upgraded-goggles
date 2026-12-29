<?php
return [
    'stateful' => explode(',', env('SANCTUM_STATEFUL_DOMAINS', 'localhost:3000,www.byteon.sa,byteon.sa')),
    'guard' => ['web'],
    'expiration' => 60 * 24 * 7,
    'token_prefix' => env('SANCTUM_TOKEN_PREFIX', ''),
    'middleware' => ['authenticate_session' => Laravel\Sanctum\Http\Middleware\AuthenticateSession::class],
];
