<?php
namespace App\Events;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;
/**
 * Fired on every CMS content change. Public channel: the Next.js site
 * listens and refetches, so edits appear realtime with no reload.
 * ShouldBroadcastNow = instant, no queue worker required for this event.
 */
class ContentUpdated implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;
    /** $theme is set when the CMS theme colours change, so open pages
     *  can recolour instantly from the payload without refetching. */
    public function __construct(
        public string $type,
        public ?int $id = null,
        public string $action = 'updated',
        public ?array $theme = null,
    ) {}
    public function broadcastWith(): array
    {
        return ['type' => $this->type, 'id' => $this->id,
                'action' => $this->action, 'theme' => $this->theme];
    }
    public function broadcastOn(): array { return [new Channel('content')]; }
    public function broadcastAs(): string { return 'content.updated'; }
}
