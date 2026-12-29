<?php
use Illuminate\Support\Facades\Route;
// Public website + admin dashboard live in the Next.js frontend.
// This backend serves the JSON API (/api/v1) and Reverb websockets.
Route::get('/', fn () => response()->json(['service' => 'BYTE ON API', 'api' => '/api/v1/content', 'admin' => 'Next.js frontend /admin']));
