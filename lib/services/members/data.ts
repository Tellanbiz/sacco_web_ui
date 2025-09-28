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
}