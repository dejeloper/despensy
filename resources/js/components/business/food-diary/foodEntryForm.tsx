import { Link, useForm } from '@inertiajs/react';
import { ArrowLeft, ChevronDown, LoaderCircle } from 'lucide-react';
import { useState } from 'react';

import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { CustomTextarea } from '@/components/ui/customTextarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { cn } from '@/lib/utils';
import { FoodEntry, Hunger, Meal } from '@/types/business/food-entry';

export const MEALS: { key: Meal; label: string }[] = [
    { key: 'breakfast', label: 'Desayuno' },
    { key: 'lunch', label: 'Comida' },
    { key: 'dinner', label: 'Cena' },
    { key: 'snack', label: 'Snacks' },
];

export const HUNGER: { key: Hunger; label: string }[] = [
    { key: 'none', label: 'Sin hambre' },
    { key: 'low', label: 'Poca' },
    { key: 'moderate', label: 'Con ganas' },
    { key: 'high', label: 'Mucha' },
    { key: 'extreme', label: 'Muchísima' },
];
const toggleOn = 'data-[state=on]:bg-primary data-[state=on]:text-primary-foreground';

/** Hora actual en punto (minutos en 00): `input type=time` no permite dejar los minutos "vacíos" al cambiar solo la hora. */
const currentHour = () => `${String(new Date().getHours()).padStart(2, '0')}:00`;

interface Props {
    date: string;
    meal: Meal;
    entry?: FoodEntry;
}

export default function FoodEntryForm({ date, meal, entry }: Props) {
    const isEdit = !!entry;
    const { data, setData, post, put, processing, errors } = useForm({
        date,
        meal,
        eaten_time: entry ? (entry.eaten_time ?? '') : currentHour(),
        description: entry?.description ?? '',
        notes: entry?.notes ?? '',
        quantity: entry?.quantity ?? '',
        kcal: entry?.kcal?.toString() ?? '',
        hunger: (entry?.hunger ?? '') as Hunger | '',
    });

    // El acordeón arranca abierto solo si ya hay algo en los opcionales (editar) o si falló su validación.
    const hasDetails = !!(data.quantity || data.kcal || data.hunger);
    const [detailsOpen, setDetailsOpen] = useState(isEdit && hasDetails);
    const showDetails = detailsOpen || !!(errors.quantity || errors.kcal || errors.hunger);

    const back = route('food-diary.index', { date: data.date || date });

    const submit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (entry) put(route('food-diary.update', entry.id));
        else post(route('food-diary.store'));
    };

    return (
        <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-5 p-4 md:py-8">
            <div className="flex items-center justify-between gap-2">
                <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{isEdit ? 'Editar entrada' : 'Nueva entrada'}</h1>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground" asChild>
                    <Link href={back}>
                        <ArrowLeft className="mr-1 h-4 w-4" /> Volver
                    </Link>
                </Button>
            </div>

            <Card>
                <CardContent>
                    <form onSubmit={submit} className="flex flex-col gap-6" autoComplete="off">
                        <div className="grid gap-2">
                            <Label>Comida</Label>
                            <ToggleGroup
                                type="single"
                                variant="outline"
                                className="grid w-full grid-cols-4"
                                value={data.meal}
                                onValueChange={(v) => v && setData('meal', v as Meal)}
                            >
                                {MEALS.map((m) => (
                                    <ToggleGroupItem key={m.key} value={m.key} className={cn('w-full', toggleOn)}>
                                        {m.label}
                                    </ToggleGroupItem>
                                ))}
                            </ToggleGroup>
                            <InputError message={errors.meal} />
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="grid gap-2">
                                <Label htmlFor="date">Fecha</Label>
                                <Input id="date" type="date" required value={data.date} onChange={(e) => setData('date', e.target.value)} />
                                <InputError message={errors.date} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="eaten_time">Hora</Label>
                                <Input id="eaten_time" type="time" value={data.eaten_time} onChange={(e) => setData('eaten_time', e.target.value)} />
                                <InputError message={errors.eaten_time} />
                            </div>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="description">Qué comí y bebí</Label>
                            <CustomTextarea
                                id="description"
                                autoFocus
                                required
                                rows={3}
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value.slice(0, 500))}
                                placeholder="Arroz con pollo y ensalada"
                                maxLength={500}
                            />
                            <InputError message={errors.description} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="notes">Notas</Label>
                            <CustomTextarea
                                id="notes"
                                rows={3}
                                value={data.notes}
                                onChange={(e) => setData('notes', e.target.value.slice(0, 1000))}
                                placeholder="Cómo me sentí, dónde comí, con quién…"
                                maxLength={1000}
                            />
                            <InputError message={errors.notes} />
                        </div>

                        <Collapsible open={showDetails} onOpenChange={setDetailsOpen} className="rounded-lg border">
                            <CollapsibleTrigger className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-sm font-medium">
                                <span>
                                    Más detalles <span className="ml-1 font-normal text-muted-foreground">· cantidad, kcal y hambre</span>
                                    {!showDetails && hasDetails && (
                                        <span className="ml-2 inline-block h-2 w-2 rounded-full bg-primary align-middle" />
                                    )}
                                </span>
                                <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform', showDetails && 'rotate-180')} />
                            </CollapsibleTrigger>

                            <CollapsibleContent className="grid gap-5 border-t px-4 py-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="quantity">Cantidad</Label>
                                        <Input
                                            id="quantity"
                                            value={data.quantity}
                                            onChange={(e) => setData('quantity', e.target.value)}
                                            maxLength={50}
                                            placeholder="1 plato, 200 g…"
                                        />
                                        <InputError message={errors.quantity} />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="kcal">kcal</Label>
                                        <Input id="kcal" type="number" min={0} value={data.kcal} onChange={(e) => setData('kcal', e.target.value)} />
                                        <InputError message={errors.kcal} />
                                    </div>
                                </div>

                                <div className="grid gap-2">
                                    <Label>Hambre antes de comer</Label>
                                    <ToggleGroup
                                        type="single"
                                        variant="outline"
                                        className="grid w-full grid-cols-5"
                                        value={data.hunger}
                                        onValueChange={(v) => setData('hunger', v as Hunger | '')}
                                    >
                                        {HUNGER.map((h) => (
                                            <ToggleGroupItem key={h.key} value={h.key} className={cn('w-full px-1 text-xs sm:text-sm', toggleOn)}>
                                                {h.label}
                                            </ToggleGroupItem>
                                        ))}
                                    </ToggleGroup>
                                    <InputError message={errors.hunger} />
                                </div>
                            </CollapsibleContent>
                        </Collapsible>

                        <div className="flex items-center justify-end gap-2">
                            <Button type="button" variant="ghost" asChild>
                                <Link href={back}>Cancelar</Link>
                            </Button>
                            <Button type="submit" disabled={processing}>
                                {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                                {isEdit ? 'Actualizar' : 'Guardar'}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
