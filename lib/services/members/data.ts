export interface Member {
    id: number;
    passport_url: string;
    full_name: string;
    national_id: string;
    gender: "male" | "female" | string;
    phone_number: string;
    email: string;
    registration_type: "staff" | "member" | string;
    staff_name?: string;
}

export interface CreateMemberParams {
    passport_url: string;
    first_name: string;
    middle_name: string;
    last_name: string;
    national_id: string;
    gender: "male" | "female" | string;
    phone_number: string;
    email: string;
}

export interface MemberGetParams {
    national_id?: string;
    phone_number?: string;
    email?: string;
    full_name?: string;
    account_id?: string;
}

export interface MemberReport {
    total_members: number;
    new_members_this_month: number;
    new_members_last_month: number;
    percentage_change_from_last_month: number;
    male_count: number;
    female_count: number;
}

export interface MonthlyMembersStat {
    month: string;  // e.g. "JAN", "FEB", "MAR"
    members: number; // number of members for that month
}