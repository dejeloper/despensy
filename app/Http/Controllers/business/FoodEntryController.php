<?php

namespace App\Http\Controllers\business;

use App\Http\Controllers\Controller;
use App\Http\Requests\business\FoodDayRequest;
use App\Http\Requests\business\FoodEntryRequest;
use App\Http\Resources\FoodDayResource;
use App\Http\Resources\FoodEntryResource;
use App\Models\business\FoodDay;
use App\Models\business\FoodEntry;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Inertia\Inertia;

/**
 * Diario personal: la hoja del día (index) solo muestra; las entradas se crean/editan en un formulario aparte.
 * Cada usuario solo ve y modifica sus propios días.
 */
class FoodEntryController extends Controller
{
    public function index(Request $request)
    {
        $date = $request->validate(['date' => 'nullable|date_format:Y-m-d'])['date'] ?? now()->toDateString();

        // Un día sin registros no se crea en BD hasta que se escribe algo en él.
        $day = $request->user()->foodDays()->with(['entries' => fn ($q) => $q->orderBy('eaten_time')->orderBy('id')])
            ->firstWhere('date', $date) ?? (new FoodDay(['date' => $date, 'water_glasses' => 0]))->setRelation('entries', collect());

        return Inertia::render('food-diary/index', [
            'day' => (new FoodDayResource($day))->resolve($request),
        ]);
    }

    public function create(Request $request)
    {
        $filters = $request->validate([
            'date' => 'nullable|date_format:Y-m-d',
            'meal' => 'nullable|in:'.implode(',', FoodEntry::MEALS),
        ]);

        return Inertia::render('food-diary/create', [
            'date' => $filters['date'] ?? now()->toDateString(),
            'meal' => $filters['meal'] ?? FoodEntry::MEALS[0],
        ]);
    }

    public function store(FoodEntryRequest $request)
    {
        $data = $request->validated();
        $day = $request->user()->foodDays()->firstOrCreate(['date' => $data['date']]);
        $day->entries()->create(Arr::except($data, 'date'));

        return redirect()->route('food-diary.index', ['date' => $data['date']])->with('success', 'Entrada registrada.');
    }

    public function edit(Request $request, FoodEntry $foodDiary)
    {
        $this->own($request, $foodDiary);

        return Inertia::render('food-diary/edit', [
            'entry' => (new FoodEntryResource($foodDiary))->resolve($request),
            'date' => $foodDiary->day->date,
        ]);
    }

    public function update(FoodEntryRequest $request, FoodEntry $foodDiary)
    {
        $this->own($request, $foodDiary);

        $data = $request->validated();
        $day = $request->user()->foodDays()->firstOrCreate(['date' => $data['date']]);
        $foodDiary->fill(Arr::except($data, 'date'))->day()->associate($day);
        $foodDiary->save();

        return redirect()->route('food-diary.index', ['date' => $data['date']])->with('success', 'Entrada actualizada.');
    }

    public function destroy(Request $request, FoodEntry $foodDiary)
    {
        $this->own($request, $foodDiary);
        $foodDiary->delete();

        return back()->with('success', 'Entrada eliminada.');
    }

    /** Peso, agua y notas del día: se guardan desde la propia hoja. */
    public function updateDay(FoodDayRequest $request)
    {
        $data = $request->validated();
        $day = $request->user()->foodDays()->firstOrNew(['date' => $data['date']]);
        $day->fill($data)->save();

        return back();
    }

    private function own(Request $request, FoodEntry $entry): void
    {
        abort_unless($entry->day->user_id === $request->user()->id, 404);
    }
}
