<?php
namespace App\Models;
use App\Models\Concerns\Translatable;
use Illuminate\Database\Eloquent\Model;
class Service extends Model
{
    use Translatable;
    protected $fillable = ['slug', 'title', 'summary', 'features', 'icon', 'sort_order', 'is_active'];
    protected function casts(): array { return ['title' => 'array', 'summary' => 'array', 'features' => 'array', 'is_active' => 'boolean']; }
}
