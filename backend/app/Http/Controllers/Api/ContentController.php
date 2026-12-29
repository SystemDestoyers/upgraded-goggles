<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\Faq;
use App\Models\Project;
use App\Models\Service;
use App\Models\Setting;
use App\Models\TeamMember;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;
/**
 * Public content endpoint consumed by the Next.js frontend (lib/api.ts).
 * Returns the same shape as the frontend fallback content, both locales
 * included; the frontend picks its locale. Cached 1h, busted on any
 * admin write (see AdminCrudController).
 */
class ContentController extends Controller
{
    public function __invoke(): JsonResponse
    {
        $content = Cache::remember('site-content', 3600, fn () => [
            'settings' => Setting::get('site', []),
            // CMS colour theme (all site colours); frontend merges over
            // its bundled V2 monochrome defaults and applies as CSS vars.
            'theme' => Setting::get('theme', []),
            'services' => Service::active()->ordered()->get(),
            'projects' => Project::active()->ordered()->get(),
            'team' => TeamMember::active()->ordered()->get(),
            'testimonials' => Testimonial::active()->ordered()->get(),
            'faqs' => Faq::active()->ordered()->get(),
        ]);
        return response()->json($content);
    }
}
