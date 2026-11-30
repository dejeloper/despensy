<?php

namespace App\Models\business;

use Illuminate\Database\Eloquent\Model;

class FoodDay extends Model
{
    // `date` se deja como string 'Y-m-d' (sin cast): con el cast `date` SQLite lo guarda como '… 00:00:00' y la búsqueda por fecha no coincide.
    protected $fillable = ['date', 'water_glasses'];

    public function entries()
    {
        return $this->hasMany(FoodEntry::class);
    }
}
