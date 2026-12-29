<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
/** Admin media uploads (project images, team photos) to the public disk. */
class MediaController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $request->validate(['file' => ['required', 'file', 'image', 'max:5120']]); // 5 MB
        $path = $request->file('file')->store('uploads/'.now()->format('Y/m'), 'public');
        return response()->json(['path' => $path, 'url' => Storage::disk('public')->url($path)], 201);
    }
    public function index(): JsonResponse
    {
        $files = collect(Storage::disk('public')->allFiles('uploads'))
            ->map(fn ($p) => ['path' => $p, 'url' => Storage::disk('public')->url($p)])->values();
        return response()->json(['data' => $files]);
    }
}
