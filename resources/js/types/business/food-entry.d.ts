export type Meal = 'breakfast' | 'lunch' | 'dinner' | 'snack';

/** Hambre antes de comer, de menos a más. */
export type Hunger = 'none' | 'low' | 'moderate' | 'high' | 'extreme';

export type FoodEntry = {
    id: number;
    meal: Meal;
    /** `HH:mm` o null. */
    eaten_time: string | null;
    description: string;
    quantity: string | null;
    kcal: number | null;
    hunger: Hunger | null;
    notes: string | null;
};

export type FoodDay = {
    /** `YYYY-MM-DD`. */
    date: string;
    water_glasses: number;
    entries: FoodEntry[];
};
