export interface AuthResult {
    access_token: string;
}

export interface SignUpParams {
    full_name: string;
    email: string;
    password: string;
}

export interface User {
  id: string;
  picture: string;
  full_name: string;
  email: string;
  role: string; // adjust if role is enum
  phone_number: string | null;
  created_at: string; // ISO date string
}

