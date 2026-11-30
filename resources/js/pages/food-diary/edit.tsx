import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

import FoodEntryForm from '@/components/business/food-diary/foodEntryForm';
import { FoodEntry } from '@/types/business/food-entry';

export default function FoodEntryEdit({ entry, date }: { entry: FoodEntry; date: string }) {
    return (
        <AppLayout>
            <Head title="Editar entrada" />
            <FoodEntryForm date={date} meal={entry.meal} entry={entry} />
        </AppLayout>
    );
}
