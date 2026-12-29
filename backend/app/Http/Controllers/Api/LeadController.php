<?php
namespace App\Http\Controllers\Api;
use App\Events\LeadCreated;
use App\Http\Controllers\Controller;
use App\Mail\NewLeadMail;
use App\Models\Lead;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\RateLimiter;
/** Public brief-form endpoint. Saves the lead, broadcasts realtime to the
 *  admin inbox, and emails a notification (queued when a worker runs). */
class LeadController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $key = 'leads:'.$request->ip();
        abort_if(RateLimiter::tooManyAttempts($key, 5), 429, 'Too many submissions, try again later.');
        RateLimiter::hit($key, 600);
        $data = $request->validate([
            'name' => ['required', 'string', 'max:160'],
            'email' => ['required', 'email', 'max:190'],
            'phone' => ['nullable', 'string', 'max:40'],
            'type' => ['nullable', 'string', 'max:80'],
            'message' => ['required', 'string', 'max:5000'],
            'locale' => ['nullable', 'in:en,ar'],
            'source' => ['nullable', 'string', 'max:80'],
        ]);
        $lead = Lead::create($data + ['status' => 'new', 'ip_address' => $request->ip()]);
        broadcast(new LeadCreated($lead));
        $notify = env('LEADS_NOTIFY_EMAIL', 'info@byteon.sa');
        if ($notify) { Mail::to($notify)->queue(new NewLeadMail($lead)); }
        return response()->json(['ok' => true, 'id' => $lead->id], 201);
    }
}
