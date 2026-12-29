<?php
namespace App\Mail;
use App\Models\Lead;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;
class NewLeadMail extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;
    public function __construct(public Lead $lead) {}
    public function envelope(): Envelope
    {
        return new Envelope(subject: 'New BYTE ON lead: '.$this->lead->name);
    }
    public function content(): Content
    {
        return new Content(htmlString: '<h2>New project lead</h2>'
            .'<p><strong>'.e($this->lead->name).'</strong> ('.e($this->lead->email).' '.e($this->lead->phone ?? '').')</p>'
            .'<p>Type: '.e($this->lead->type ?? '-').'</p><p>'.nl2br(e($this->lead->message)).'</p>');
    }
}
