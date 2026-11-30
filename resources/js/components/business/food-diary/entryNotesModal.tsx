import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { FoodEntry } from '@/types/business/food-entry';

interface Props {
    entry: FoodEntry | null;
    onOpenChange: (open: boolean) => void;
}

export function EntryNotesModal({ entry, onOpenChange }: Props) {
    return (
        <Dialog open={!!entry} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Notas</DialogTitle>
                    <DialogDescription>{entry?.description}</DialogDescription>
                </DialogHeader>
                <p className="text-sm whitespace-pre-wrap">{entry?.notes}</p>
            </DialogContent>
        </Dialog>
    );
}
