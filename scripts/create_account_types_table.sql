-- Create account_types table for managing different types of savings accounts
CREATE TABLE IF NOT EXISTS account_types (
    id bigint PRIMARY KEY DEFAULT nextval('account_id_seq'),
    label varchar(100) NOT NULL,
    name varchar(40) NOT NULL UNIQUE,
    description varchar(255) NOT NULL,
    active boolean NOT NULL DEFAULT true,
    interest_rate numeric(5,2) NOT NULL DEFAULT 0,
    can_withdraw boolean NOT NULL DEFAULT true,
    can_deposit boolean NOT NULL DEFAULT true,
    min_balance numeric(15,2) NOT NULL DEFAULT 0,
    max_withdrawal_per_day numeric(15,2) DEFAULT 0,
    is_fixed_term boolean NOT NULL DEFAULT false,
    fixed_term_months int NOT NULL DEFAULT 0,
    created_at timestamptz NOT NULL DEFAULT now()
);

-- Create index for better performance on name lookups
CREATE INDEX IF NOT EXISTS idx_account_types_name ON account_types(name);
CREATE INDEX IF NOT EXISTS idx_account_types_active ON account_types(active);

-- Insert some default account types
INSERT INTO account_types (label, name, description, interest_rate, min_balance, can_withdraw, can_deposit) VALUES
('Regular Savings', 'regular_savings', 'Standard savings account with flexible deposits and withdrawals', 2.50, 100.00, true, true),
('Premium Savings', 'premium_savings', 'High-yield savings account with higher minimum balance requirement', 4.00, 5000.00, true, true),
('Fixed Deposit', 'fixed_deposit', '12-month fixed deposit account with higher interest rate', 6.50, 1000.00, false, true),
('Youth Savings', 'youth_savings', 'Special savings account for members under 25 years old', 3.00, 50.00, true, true)
ON CONFLICT (name) DO NOTHING;

-- Update fixed deposit to be a fixed term account
UPDATE account_types 
SET is_fixed_term = true, fixed_term_months = 12 
WHERE name = 'fixed_deposit';
