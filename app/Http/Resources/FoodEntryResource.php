<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class FoodEntryResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'meal' => $this->meal,
            'eaten_time' => $this->eaten_time ? substr($this->eaten_time, 0, 5) : null,
            'description' => $this->description,
            'quantity' => $this->quantity,
            'kcal' => $this->kcal,
            'hunger' => $this->hunger,
            'notes' => $this->notes,
        ];
    }
}
