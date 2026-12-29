<?php
namespace App\Events;
use App\Models\Lead;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;
/** New lead -> realtime notification in the Next.js admin inbox. */
class LeadCreated implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;
    public function __construct(public Lead $lead) {}
    public function broadcastOn(): array { return [new PrivateChannel('admin.leads')]; }
    public function broadcastAs(): string { return 'lead.created'; }
    public function broadcastWith(): array
    {
        return ['lead' => $this->lead->only(['id', 'name', 'email', 'phone', 'type', 'message', 'locale', 'status', 'created_at'])];
    }
}
