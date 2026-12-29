<?php
namespace App\Models;
use App\Models\Concerns\Translatable;
use Illuminate\Database\Eloquent\Model;
class TeamMember extends Model
{
    use Translatable;
    protected $fillable = ['name', 'role', 'email', 'photo', 'bio', 'sort_order', 'is_active'];
    protected function casts(): array { return ['role' => 'array', 'bio' => 'array', 'is_active' => 'boolean']; }
}
