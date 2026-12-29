<?php
use App\Http\Controllers\Api\AdminCrudController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ContentController;
use App\Http\Controllers\Api\LeadController;
use App\Http\Controllers\Api\MediaController;
use Illuminate\Support\Facades\Broadcast;
use Illuminate\Support\Facades\Route;
/*
|--------------------------------------------------------------------------
| BYTE ON API v1
|--------------------------------------------------------------------------
| Public:  GET  /content            (all site content, both locales)
|          POST /leads              (brief form)
| Auth:    POST /auth/login        (Sanctum token for the Next.js admin)
| Admin:   GET/POST/PUT/DELETE /admin/{type}[/{id}]
|          types: services projects team testimonials faqs pages
|                 sections settings leads (leads: list/update/delete)
|          POST /admin/media, GET /admin/media
| Realtime: POST /broadcasting/auth (private channel authorization)
*/
Route::prefix('v1')->group(function () {
    Route::get('/content', ContentController::class);
    Route::post('/leads', [LeadController::class, 'store']);
    Route::post('/auth/login', [AuthController::class, 'login']);
    Broadcast::routes(['middleware' => ['auth:sanctum'], 'prefix' => 'v1']);
    Route::middleware(['auth:sanctum', 'admin'])->group(function () {
        Route::get('/auth/me', [AuthController::class, 'me']);
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::post('/admin/media', [MediaController::class, 'store']);
        Route::get('/admin/media', [MediaController::class, 'index']);
        Route::get('/admin/{type}', [AdminCrudController::class, 'index']);
        Route::post('/admin/{type}', [AdminCrudController::class, 'store']);
        Route::put('/admin/{type}/{id}', [AdminCrudController::class, 'update']);
        Route::delete('/admin/{type}/{id}', [AdminCrudController::class, 'destroy']);
    });
});
