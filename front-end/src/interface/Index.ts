export interface Activity {
    project: { id: number; name: string };
    employee: { id: number; name: string };
    date: string;
    hours: number;
}