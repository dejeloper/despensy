<?php

namespace App\Http\Requests\business;

use Illuminate\Foundation\Http\FormRequest;

class FoodDayRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'date' => 'required|date_format:Y-m-d',
            'water_glasses' => 'sometimes|integer|min:0|max:20',
        ];
    }

    public function messages(): array
    {
        return [
            'date.required' => 'La fecha es obligatoria.',
            'date.date_format' => 'La fecha no es válida.',
            'water_glasses.integer' => 'Los vasos de agua deben ser un número entero.',
            'water_glasses.min' => 'Los vasos de agua no pueden ser negativos.',
            'water_glasses.max' => 'Los vasos de agua no pueden superar 20.',
        ];
    }
}
