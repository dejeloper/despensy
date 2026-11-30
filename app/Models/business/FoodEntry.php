<?php

namespace App\Models\business;

use Illuminate\Database\Eloquent\Model;

class FoodEntry extends Model
{
    /** Secciones de la hoja, en el orden en que se muestran. */
    public const MEALS = ['breakfast', 'lunch', 'dinner', 'snack'];

    /** Hambre antes de comer, de menos a más. */
    public const HUNGER = ['none', 'low', 'moderate', 'high', 'extreme'];

    protected $fillable = ['meal', 'eaten_time', 'description', 'quantity', 'kcal', 'hunger', 'notes'];

    public function day()
    {
        return $this->belongsTo(FoodDay::class, 'food_day_id');
    }
}
