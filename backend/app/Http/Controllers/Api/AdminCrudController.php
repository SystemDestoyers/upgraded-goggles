<?php
namespace App\Http\Controllers\Api;
use App\Events\ContentUpdated;
use App\Http\Controllers\Controller;
use App\Models\Faq;
use App\Models\Lead;
use App\Models\Page;
use App\Models\Project;
use App\Models\Section;
use App\Models\Service;
use App\Models\Setting;
use App\Models\TeamMember;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
/**
 * Generic admin CRUD for every CMS content type — one controller, one
 * registry. Adding a content type = add a line to $types + a model +
 * migration + an entry in the frontend admin schema. Every write busts
 * the content cache and broadcasts ContentUpdated (realtime site refresh).
 */
class AdminCrudController extends Controller
{
    /** type => [model, validation rules] */
    protected array $types = [
        'services' => [Service::class, ['slug' => 'required|string|max:120', 'title' => 'required|array', 'summary' => 'nullable|array', 'features' => 'nullable|array', 'icon' => 'nullable|string', 'sort_order' => 'nullable|integer', 'is_active' => 'nullable|boolean']],
        'projects' => [Project::class, ['name' => 'required|string|max:160', 'domain' => 'required|string|max:160', 'url' => 'required|url|max:255', 'category' => 'nullable|array', 'description' => 'nullable|array', 'image' => 'nullable|string', 'sort_order' => 'nullable|integer', 'is_active' => 'nullable|boolean']],
        'team' => [TeamMember::class, ['name' => 'required|string|max:160', 'role' => 'nullable|array', 'email' => 'nullable|email', 'photo' => 'nullable|string', 'bio' => 'nullable|array', 'sort_order' => 'nullable|integer', 'is_active' => 'nullable|boolean']],
        'testimonials' => [Testimonial::class, ['author' => 'required|string|max:160', 'role' => 'nullable|array', 'quote' => 'required|array', 'rating' => 'nullable|integer|min:1|max:5', 'sort_order' => 'nullable|integer', 'is_active' => 'nullable|boolean']],
        'faqs' => [Faq::class, ['question' => 'required|array', 'answer' => 'required|array', 'sort_order' => 'nullable|integer', 'is_active' => 'nullable|boolean']],
        'pages' => [Page::class, ['slug' => 'required|string|max:120', 'title' => 'nullable|array', 'seo_title' => 'nullable|array', 'seo_description' => 'nullable|array', 'is_active' => 'nullable|boolean']],
        'sections' => [Section::class, ['page_id' => 'required|exists:pages,id', 'key' => 'required|string|max:120', 'heading' => 'nullable|array', 'body' => 'nullable|array', 'sort_order' => 'nullable|integer', 'is_active' => 'nullable|boolean']],
        'settings' => [Setting::class, ['key' => 'required|string|max:120', 'value' => 'nullable|array']],
        'leads' => [Lead::class, ['status' => 'sometimes|in:new,contacted,quoted,won,lost']],
    ];
    protected function model(string $type): string
    {
        abort_unless(isset($this->types[$type]), 404, 'Unknown content type.');
        return $this->types[$type][0];
    }
    public function index(string $type): JsonResponse
    {
        $model = $this->model($type);
        $query = $model::query();
        if (in_array($type, ['services', 'projects', 'team', 'testimonials', 'faqs', 'sections'])) {
            $query->ordered();
        }
        if ($type === 'leads') { $query->latest(); }
        return response()->json(['data' => $query->get()]);
    }
    public function store(Request $request, string $type): JsonResponse
    {
        abort_if($type === 'leads', 405, 'Leads are created by the public form.');
        $model = $this->model($type);
        $record = $model::create($request->validate($this->rules($request, $type)));
        $this->changed($type, $record);
        return response()->json(['data' => $record], 201);
    }
    public function update(Request $request, string $type, int $id): JsonResponse
    {
        $model = $this->model($type);
        $record = $model::findOrFail($id);
        $rules = collect($this->rules($request, $type, $record))
            ->map(fn ($r) => str_replace('required', 'sometimes', $r))->all();
        $record->update($request->validate($rules));
        $this->changed($type, $record->fresh());
        return response()->json(['data' => $record->fresh()]);
    }
    public function destroy(string $type, int $id): JsonResponse
    {
        $model = $this->model($type);
        $record = $model::findOrFail($id);
        $record->delete();
        $this->changed($type, $record, 'deleted');
        return response()->json(['ok' => true]);
    }
    /**
     * Validation rules for a type. The `theme` settings record is special:
     * its value must be an object of hex colour tokens (the CMS colour
     * pattern) — every value a #rgb/#rrggbb/#rrggbbaa hex string.
     */
    protected function rules(Request $request, string $type, mixed $record = null): array
    {
        $rules = $this->types[$type][1];
        $key = $request->input('key', $record?->key);
        if ($type === 'settings' && $key === 'theme') {
            $rules['value'] = 'required|array';
            $rules['value.*'] = ['required', 'string',
                'regex:/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/'];
        }
        return $rules;
    }
    protected function changed(string $type, mixed $record, string $action = 'updated'): void
    {
        Cache::forget('site-content');
        $theme = ($type === 'settings' && ($record?->key ?? null) === 'theme')
            ? $record->value : null;
        broadcast(new ContentUpdated($type, $record?->id, $action, $theme));
    }
}
