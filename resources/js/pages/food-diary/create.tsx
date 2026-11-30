import { Head } from '@inertiajs/react';

import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

import FoodEntryForm from '@/components/business/food-diary/foodEntryForm';
import { Meal } from '@/types/business/food-entry';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Inicio', href: '/' },
    { title: 'Diario de comida', href: '/dashboard/food-diary' },
    { title: 'Nueva entrada', href: '#' },
];

export default function FoodEntryCreate({ date, meal }: { date: string; meal: Meal }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Nueva entrada" />
            <FoodEntryForm date={date} meal={meal} />
        </AppLayout>
    );
}
