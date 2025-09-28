-- Create loan_types table for managing different types of loans offered by the SACCO
create table if not exists loan_types (
    id serial primary key,
    name varchar(100) not null unique,
    description text,
    default_interest_rate numeric(5,2) not null default 0.00,
    max_term_months int not null default 0,
    created_at timestamptz not null default now()
);

-- Insert some sample loan types
insert into loan_types (name, description, default_interest_rate, max_term_months) values
('Personal Loan', 'General purpose personal loans for members', 12.50, 36),
('Emergency Loan', 'Quick loans for emergency situations', 10.00, 12),
('Business Loan', 'Loans for business development and expansion', 15.00, 60),
('Asset Financing', 'Loans for purchasing assets like vehicles or equipment', 14.00, 48),
('Education Loan', 'Loans for educational expenses and school fees', 8.00, 24)
on conflict (name) do nothing;
