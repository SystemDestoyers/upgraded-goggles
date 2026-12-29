<?php
use Illuminate\Support\Facades\Broadcast;
// Public 'content' channel needs no authorization.
// Private admin channels: only admin users may listen.
Broadcast::channel('admin.leads', fn ($user) => (bool) $user->is_admin);
Broadcast::channel('admin.content', fn ($user) => (bool) $user->is_admin);
