<?php
return ['default' => env('FILESYSTEM_DISK', 'public'),
    'disks' => [
        'local' => ['driver' => 'local', 'root' => storage_path('app/private'), 'serve' => true],
        'public' => ['driver' => 'local', 'root' => storage_path('app/public'),
            'url' => rtrim(env('APP_URL', 'http://localhost'), '/').'/storage', 'visibility' => 'public'],
    ],
    'links' => [public_path('storage') => storage_path('app/public')]];
