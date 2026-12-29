<?php
namespace App\Models\Concerns;
/**
 * Translatable JSON columns: each translatable attribute is stored as
 * {"en": "...", "ar": "..."} and cast to array. Adding a language later =
 * add its key to the JSON; no migration needed. Frontend picks its locale.
 */
trait Translatable
{
    public function localized(string $attribute, string $locale = 'en'): ?string
    {
        $value = $this->{$attribute};
        if (is_array($value)) {
            return $value[$locale] ?? $value['en'] ?? (array_values($value)[0] ?? null);
        }
        return $value;
    }
    public function scopeOrdered($query) { return $query->orderBy('sort_order')->orderBy('id'); }
    public function scopeActive($query) { return $query->where('is_active', true); }
}
