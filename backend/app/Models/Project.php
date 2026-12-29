<?php
namespace App\Models;
use App\Models\Concerns\Translatable;
use Illuminate\Database\Eloquent\Model;
class Project extends Model
{
    use Translatable;
    protected $fillable = ['name', 'domain', 'url', 'category', 'description', 'image', 'sort_order', 'is_active'];
    protected function casts(): array { return ['category' => 'array', 'description' => 'array', 'is_active' => 'boolean']; }
}
