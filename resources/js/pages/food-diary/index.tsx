import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { ChevronLeft, ChevronRight, Droplet, NotebookText, Pencil, Plus, Trash } from 'lucide-react';
import { useState } from 'react';

import { type BreadcrumbItem } from '@/types';
import { FoodDay, FoodEntry } from '@/types/business/food-entry';

import { EntryNotesModal } from '@/components/business/food-diary/entryNotesModal';
import { HUNGER, MEALS } from '@/components/business/food-diary/foodEntryForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Inicio', href: '/' },
    { title: 'Diario de comida', href: '#' },
];

const GLASSES = 8;
const th = 'px-3 py-2 text-left text-xs font-medium tracking-wide text-muted-foreground uppercase';
const td = 'px-3 py-3 align-top';

const fmt = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const shiftDay = (date: string, days: number) => {
    const d = new Date(`${date}T12:00`);
    d.setDate(d.getDate() + days);
    return fmt(d);
};

const goTo = (date: string) => router.get(route('food-diary.index'), { date }, { preserveScroll: true });
const sumKcal = (entries: FoodEntry[]) => entries.reduce((sum, e) => sum + (e.kcal ?? 0), 0);

function DaySheet({ day }: { day: FoodDay }) {
    const [glasses, setGlasses] = useState(day.water_glasses);
    const [notesEntry, setNotesEntry] = useState<FoodEntry | null>(null);

    const saveDay = (fields: Record<string, unknown>) =>
        router.put(route('food-diary.day.update'), { date: day.date, ...fields }, { preserveScroll: true });
    const totalKcal = sumKcal(day.entries);

    return (
        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-5 p-4 md:py-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Diario de comidas</h1>

                <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-1">
                        <Button variant="outline" size="icon" title="Día anterior" onClick={() => goTo(shiftDay(day.date, -1))}>
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Input
                            type="date"
                            aria-label="Fecha"
                            className="w-40"
                            value={day.date}
                            onChange={(e) => e.target.value && goTo(e.target.value)}
                        />
                        <Button variant="outline" size="icon" title="Día siguiente" onClick={() => goTo(shiftDay(day.date, 1))}>
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                    {day.date !== fmt(new Date()) && (
                        <Button variant="ghost" size="sm" onClick={() => goTo(fmt(new Date()))}>
                            Hoy
                        </Button>
                    )}
                    <Button asChild size="sm">
                        <Link href={route('food-diary.create', { date: day.date })}>
                            <Plus className="mr-1 h-4 w-4" /> Nueva entrada
                        </Link>
                    </Button>
                </div>
            </div>

            <Card>
                <CardContent className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
                    <div>
                        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Total del día</p>
                        <p className="text-2xl font-semibold">
                            {totalKcal} <span className="text-base font-normal text-muted-foreground">kcal</span>
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                            Agua · {glasses}/{GLASSES} vasos
                        </p>
                        <div className="mt-1 flex gap-1">
                            {Array.from({ length: GLASSES }, (_, i) => (
                                <button
                                    key={i}
                                    type="button"
                                    aria-label={`Vaso ${i + 1}`}
                                    aria-pressed={i < glasses}
                                    className="rounded-full p-0.5 transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                                    onClick={() => {
                                        const next = glasses === i + 1 ? i : i + 1;
                                        setGlasses(next);
                                        saveDay({ water_glasses: next });
                                    }}
                                >
                                    <Droplet className={cn('h-6 w-6', i < glasses ? 'fill-sky-500 text-sky-500' : 'text-muted-foreground/40')} />
                                </button>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="py-2">
                <CardContent className="overflow-x-auto px-2">
                    <table className="w-full min-w-[640px] border-collapse text-sm">
                        <thead>
                            <tr className="border-b">
                                <th className={cn(th, 'w-20')}>Hora</th>
                                <th className={th}>Qué comí y bebí</th>
                                <th className={cn(th, 'w-32')}>Cantidad</th>
                                <th className={cn(th, 'w-20')}>kcal</th>
                                <th className={cn(th, 'w-28')}>Hambre</th>
                                <th className="w-24" />
                            </tr>
                        </thead>
                        {MEALS.map(({ key, label }) => {
                            const entries = day.entries.filter((e) => e.meal === key);
                            return (
                                <tbody key={key}>
                                    <tr className="bg-muted/60">
                                        <td colSpan={3} className="px-3 py-2 font-semibold">
                                            {label}
                                        </td>
                                        <td className="px-3 py-2 font-medium text-muted-foreground">{sumKcal(entries) || ''}</td>
                                        <td colSpan={2} />
                                    </tr>
                                    {entries.length === 0 && (
                                        <tr>
                                            <td colSpan={6} className="px-3 py-3 text-muted-foreground/70 italic">
                                                Sin registros
                                            </td>
                                        </tr>
                                    )}
                                    {entries.map((e) => (
                                        <tr key={e.id} className="border-b last:border-0 hover:bg-muted/30">
                                            <td className={cn(td, 'text-muted-foreground tabular-nums')}>{e.eaten_time}</td>
                                            <td className={td}>{e.description}</td>
                                            <td className={td}>{e.quantity}</td>
                                            <td className={cn(td, 'tabular-nums')}>{e.kcal}</td>
                                            <td className={td}>{HUNGER.find((h) => h.key === e.hunger)?.label}</td>
                                            <td className="px-2 py-2 text-right align-top whitespace-nowrap">
                                                {e.notes && (
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        title="Ver notas"
                                                        onClick={() => setNotesEntry(e)}
                                                    >
                                                        <NotebookText className="h-4 w-4" />
                                                    </Button>
                                                )}
                                                <Button asChild variant="ghost" size="icon" className="h-8 w-8" title="Editar">
                                                    <Link href={route('food-diary.edit', e.id)}>
                                                        <Pencil className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 hover:text-destructive"
                                                    title="Eliminar"
                                                    onClick={() =>
                                                        confirm('¿Eliminar esta entrada?') &&
                                                        router.delete(route('food-diary.destroy', e.id), { preserveScroll: true })
                                                    }
                                                >
                                                    <Trash className="h-4 w-4" />
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            );
                        })}
                    </table>
                </CardContent>
            </Card>

            <EntryNotesModal entry={notesEntry} onOpenChange={(open) => !open && setNotesEntry(null)} />
        </div>
    );
}

export default function FoodDiaryIndex({ day }: { day: FoodDay }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Diario de comida" />
            {/* key: al cambiar de día se reinicia el agua local */}
            <DaySheet key={day.date} day={day} />
        </AppLayout>
    );
}
