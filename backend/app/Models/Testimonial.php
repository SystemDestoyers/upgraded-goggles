<?php
namespace App\Models;
use App\Models\Concerns\Translatable;
use Illuminate\Database\Eloquent\Model;
class Testimonial extends Model
{
    use Translatable;
    protected $fillable = ['author', 'role', 'quote', 'rating', 'sort_order', 'is_active'];
    protected function casts(): array { return ['role' => 'array', 'quote' => 'array', 'is_active' => 'boolean']; }
}
