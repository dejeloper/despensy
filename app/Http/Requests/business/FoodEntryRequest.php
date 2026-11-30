<?php

namespace App\Http\Requests\business;

use App\Models\business\FoodEntry;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class FoodEntryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'date' => 'required|date_format:Y-m-d',
            'meal' => ['required', Rule::in(FoodEntry::MEALS)],
            'eaten_time' => 'nullable|date_format:H:i',
            'description' => 'required|string|max:500',
            'quantity' => 'nullable|string|max:50',
            'kcal' => 'nullable|integer|min:0|max:20000',
            'hunger' => ['nullable', Rule::in(FoodEntry::HUNGER)],
            'notes' => 'nullable|string|max:1000',
        ];
    }

    public function messages(): array
    {
        return [
            'date.required' => 'La fecha es obligatoria.',
            'date.date_format' => 'La fecha no es válida.',
            'meal.required' => 'La comida es obligatoria.',
            'meal.in' => 'La comida seleccionada no es válida.',
            'eaten_time.date_format' => 'La hora no es válida.',
            'description.required' => 'Describe lo que comiste.',
            'description.string' => 'La descripción debe ser una cadena de texto.',
            'description.max' => 'La descripción no puede tener más de 500 caracteres.',
            'quantity.max' => 'La cantidad no puede tener más de 50 caracteres.',
            'kcal.integer' => 'Las kcal deben ser un número entero.',
            'kcal.min' => 'Las kcal no pueden ser negativas.',
            'kcal.max' => 'Las kcal no pueden superar 20000.',
            'hunger.in' => 'El nivel de hambre seleccionado no es válido.',
            'notes.string' => 'Las notas deben ser texto.',
            'notes.max' => 'Las notas no pueden tener más de 1000 caracteres.',
        ];
    }
}
