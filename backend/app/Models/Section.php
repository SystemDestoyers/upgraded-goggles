<?php
namespace App\Models;
use App\Models\Concerns\Translatable;
use Illuminate\Database\Eloquent\Model;
class Section extends Model
{
    use Translatable;
    protected $fillable = ['page_id', 'key', 'heading', 'body', 'sort_order', 'is_active'];
    protected function casts(): array
    {
        return ['heading' => 'array', 'body' => 'array', 'is_active' => 'boolean'];
    }
    public function page() { return $this->belongsTo(Page::class); }
}
