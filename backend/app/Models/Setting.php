<?php
namespace App\Models;
use App\Models\Concerns\Translatable;
use Illuminate\Database\Eloquent\Model;
class Setting extends Model
{
    use Translatable;
    protected $fillable = ['key', 'value'];
    protected function casts(): array { return ['value' => 'array']; }
    public static function get(string $key, mixed $default = null): mixed
    {
        return static::query()->where('key', $key)->first()?->value ?? $default;
    }
}
