<?php
namespace App\Models;
use App\Models\Concerns\Translatable;
use Illuminate\Database\Eloquent\Model;
class Page extends Model
{
    use Translatable;
    protected $fillable = ['slug', 'title', 'seo_title', 'seo_description', 'is_active'];
    protected function casts(): array { return ['title' => 'array', 'seo_title' => 'array', 'seo_description' => 'array', 'is_active' => 'boolean']; }
    public function sections() { return $this->hasMany(Section::class)->ordered(); }
}
