export interface iEvent{
    family_id: number;
    child_id: number;
    created_by?: number;
    title: string;
    start_at?: Date;
    end_at?: Date;
    location: string;
    notes?: string;
}