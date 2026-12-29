<?php
namespace App\Models;
use App\Models\Concerns\Translatable;
use Illuminate\Database\Eloquent\Model;
class Faq extends Model
{
    use Translatable;
    protected $fillable = ['question', 'answer', 'sort_order', 'is_active'];
    protected function casts(): array { return ['question' => 'array', 'answer' => 'array', 'is_active' => 'boolean']; }
}
