<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class FoodDayResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'date' => $this->date,
            'water_glasses' => $this->water_glasses,
            // resolve(): una colección anidada la envuelve Inertia en {data: [...]} y el front espera un arreglo.
            'entries' => FoodEntryResource::collection($this->entries)->resolve($request),
        ];
    }
}
