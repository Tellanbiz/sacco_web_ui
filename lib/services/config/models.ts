export interface AuditLog {
  id: string;
  entity_type: "user" | "member";
  action: string;
  description: string;
  ip_address: string;
  user_agent: string;
  entity: {
    id: string;
    full_name: string;
    picture: string;
  };
}


export interface UserRole {
  id: string;
  name: string;
  description: string;

  // Member management
  register_member: boolean;
  view_members: boolean;
  edit_member: boolean;
  suspend_member: boolean;
  delete_member: boolean;
  view_member_reports: boolean;

  // Loan management
  create_loan_applications: boolean;
  view_loan_applications: boolean;
  approve_loan_applications: boolean;
  disburse_loan_applications: boolean;
  manage_loan_repayments: boolean;
  waive_interest: boolean;
  view_loan_reports: boolean;

  // Transaction management
  create_transactions: boolean;
  view_transactions: boolean;
  reverse_transactions: boolean;

  // Savings
  view_savings_accounts: boolean;
  manage_savings_accounts: boolean;

  // User & Role management
  register_user: boolean;
  manage_users: boolean;
  manage_roles: boolean;

  // System & Settings
  manage_settings: boolean;
  view_financial_reports: boolean;
  view_audit_logs: boolean;

  // Metadata
  created_at: string;
  updated_at: string | null;
}

export interface UserRoleParams {
	role_id: string;
	user_id: string;
}

export interface SubmitUserRoleRequest {
  id?: string;
  name: string;
  description: string;
  register_member: boolean;
  view_members: boolean;
  edit_member: boolean;
  suspend_member: boolean;
  delete_member: boolean;
  view_member_reports: boolean;
  create_loan_applications: boolean;
  view_loan_applications: boolean;
  approve_loan_applications: boolean;
  disburse_loan_applications: boolean;
  manage_loan_repayments: boolean;
  waive_interest: boolean;
  view_loan_reports: boolean;
  create_transactions: boolean;
  view_transactions: boolean;
  reverse_transactions: boolean;
  view_savings_accounts: boolean;
  manage_savings_accounts: boolean;
  register_user: boolean;
  manage_users: boolean;
  manage_roles: boolean;
  manage_settings: boolean;
  view_financial_reports: boolean;
  view_audit_logs: boolean;
}

export interface SubmitAdministratorRequest {
  id?: string;
  full_name: string;
  email: string;
  phone_number: string;
  password?: string;
}