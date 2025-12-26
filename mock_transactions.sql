-- Mock data for testing transactions
-- Banking user: 4
-- Institutions: 1-5
-- Transaction types: 10 (debit), 20 (credit)

-- Insert statements and capture their IDs, then insert all transactions
WITH inserted_statements AS (
  INSERT INTO statement (banking_user_id, institution_id, period_start, period_end, date_added) VALUES
  (4, 1, '2025-11-01 00:00:00'::timestamp, '2025-11-30 23:59:59'::timestamp, '2025-12-01 08:00:00'::timestamp),
  (4, 2, '2025-11-01 00:00:00'::timestamp, '2025-11-30 23:59:59'::timestamp, '2025-12-01 08:15:00'::timestamp),
  (4, 3, '2025-12-01 00:00:00'::timestamp, '2025-12-24 23:59:59'::timestamp, '2025-12-25 07:00:00'::timestamp)
  RETURNING statement_id, institution_id
),
statement_ids AS (
  SELECT 
    statement_id,
    institution_id,
    ROW_NUMBER() OVER (ORDER BY statement_id) as row_num
  FROM inserted_statements
),
transaction_data AS (
  -- Transactions for Statement 1 (Institution 1 - November)
  SELECT 1 as stmt_num, transaction_type_lookup_code, description, amount, transaction_date, date_added, date_updated
  FROM (VALUES
  -- Credits
  (20, 'Paycheck Deposit', 2500, '2025-11-01 09:00:00'::timestamp, '2025-11-01 09:00:00'::timestamp, '2025-11-01 09:00:00'::timestamp),
  (20, 'Freelance Payment', 650, '2025-11-15 14:30:00'::timestamp, '2025-11-15 14:30:00'::timestamp, '2025-11-15 14:30:00'::timestamp),
  -- Debits
  (10, 'Rent Payment', -1200, '2025-11-01 10:00:00'::timestamp, '2025-11-01 10:00:00'::timestamp, '2025-11-01 10:00:00'::timestamp),
  (10, 'Grocery Store - Whole Foods', -85, '2025-11-03 18:23:00'::timestamp, '2025-11-03 18:23:00'::timestamp, '2025-11-03 18:23:00'::timestamp),
  (10, 'Gas Station', -45, '2025-11-05 07:45:00'::timestamp, '2025-11-05 07:45:00'::timestamp, '2025-11-05 07:45:00'::timestamp),
  (10, 'Restaurant - Pizza Place', -32, '2025-11-08 19:30:00'::timestamp, '2025-11-08 19:30:00'::timestamp, '2025-11-08 19:30:00'::timestamp),
  (10, 'Electric Bill', -99, '2025-11-10 00:00:00'::timestamp, '2025-11-10 00:00:00'::timestamp, '2025-11-10 00:00:00'::timestamp),
  (10, 'Internet Service', -80, '2025-11-12 00:00:00'::timestamp, '2025-11-12 00:00:00'::timestamp, '2025-11-12 00:00:00'::timestamp),
  (10, 'Grocery Store - Trader Joes', -68, '2025-11-17 16:12:00'::timestamp, '2025-11-17 16:12:00'::timestamp, '2025-11-17 16:12:00'::timestamp),
  (10, 'Coffee Shop', -5, '2025-11-20 08:15:00'::timestamp, '2025-11-20 08:15:00'::timestamp, '2025-11-20 08:15:00'::timestamp),
  (10, 'Movie Tickets', -28, '2025-11-22 20:00:00'::timestamp, '2025-11-22 20:00:00'::timestamp, '2025-11-22 20:00:00'::timestamp),
  (10, 'Gas Station', -43, '2025-11-25 08:30:00'::timestamp, '2025-11-25 08:30:00'::timestamp, '2025-11-25 08:30:00'::timestamp)
  ) AS t(transaction_type_lookup_code, description, amount, transaction_date, date_added, date_updated)
  
  UNION ALL
  
  -- Transactions for Statement 2 (Institution 2 - November)
  SELECT 2 as stmt_num, transaction_type_lookup_code, description, amount, transaction_date, date_added, date_updated
  FROM (VALUES
  -- Credits
  (20, 'Direct Deposit - Salary', 3500, '2025-11-01 00:00:00'::timestamp, '2025-11-01 00:00:00'::timestamp, '2025-11-01 00:00:00'::timestamp),
  (20, 'Refund - Amazon', 46, '2025-11-12 14:23:00'::timestamp, '2025-11-12 14:23:00'::timestamp, '2025-11-12 14:23:00'::timestamp),
  -- Debits
  (10, 'Mortgage Payment', -1550, '2025-11-01 08:00:00'::timestamp, '2025-11-01 08:00:00'::timestamp, '2025-11-01 08:00:00'::timestamp),
  (10, 'Car Payment', -385, '2025-11-01 08:05:00'::timestamp, '2025-11-01 08:05:00'::timestamp, '2025-11-01 08:05:00'::timestamp),
  (10, 'Insurance - Auto', -128, '2025-11-05 00:00:00'::timestamp, '2025-11-05 00:00:00'::timestamp, '2025-11-05 00:00:00'::timestamp),
  (10, 'Pharmacy - CVS', -33, '2025-11-07 11:30:00'::timestamp, '2025-11-07 11:30:00'::timestamp, '2025-11-07 11:30:00'::timestamp),
  (10, 'Restaurant - Sushi Bar', -79, '2025-11-10 19:45:00'::timestamp, '2025-11-10 19:45:00'::timestamp, '2025-11-10 19:45:00'::timestamp),
  (10, 'Online Shopping - Amazon', -125, '2025-11-14 15:20:00'::timestamp, '2025-11-14 15:20:00'::timestamp, '2025-11-14 15:20:00'::timestamp),
  (10, 'Gym Membership', -50, '2025-11-15 00:00:00'::timestamp, '2025-11-15 00:00:00'::timestamp, '2025-11-15 00:00:00'::timestamp),
  (10, 'Streaming Service - Netflix', -16, '2025-11-18 00:00:00'::timestamp, '2025-11-18 00:00:00'::timestamp, '2025-11-18 00:00:00'::timestamp),
  (10, 'Hair Salon', -65, '2025-11-23 14:00:00'::timestamp, '2025-11-23 14:00:00'::timestamp, '2025-11-23 14:00:00'::timestamp)
  ) AS t(transaction_type_lookup_code, description, amount, transaction_date, date_added, date_updated)
  
  UNION ALL
  
  -- Transactions for Statement 3 (Institution 3 - December)
  SELECT 3 as stmt_num, transaction_type_lookup_code, description, amount, transaction_date, date_added, date_updated
  FROM (VALUES
  -- Credits
  (20, 'Payroll Deposit', 2500, '2025-12-01 09:00:00'::timestamp, '2025-12-01 09:00:00'::timestamp, '2025-12-01 09:00:00'::timestamp),
  (20, 'Holiday Bonus', 750, '2025-12-15 12:00:00'::timestamp, '2025-12-15 12:00:00'::timestamp, '2025-12-15 12:00:00'::timestamp),
  (20, 'Cash Back Rewards', 28, '2025-12-20 00:00:00'::timestamp, '2025-12-20 00:00:00'::timestamp, '2025-12-20 00:00:00'::timestamp),
  -- Debits
  (10, 'Rent Payment', -1200, '2025-12-01 10:00:00'::timestamp, '2025-12-01 10:00:00'::timestamp, '2025-12-01 10:00:00'::timestamp),
  (10, 'Grocery Store - Safeway', -92, '2025-12-02 17:45:00'::timestamp, '2025-12-02 17:45:00'::timestamp, '2025-12-02 17:45:00'::timestamp),
  (10, 'Gas Station - Shell', -51, '2025-12-04 08:20:00'::timestamp, '2025-12-04 08:20:00'::timestamp, '2025-12-04 08:20:00'::timestamp),
  (10, 'Holiday Shopping - Target', -156, '2025-12-08 15:30:00'::timestamp, '2025-12-08 15:30:00'::timestamp, '2025-12-08 15:30:00'::timestamp),
  (10, 'Restaurant - Italian Place', -69, '2025-12-10 20:15:00'::timestamp, '2025-12-10 20:15:00'::timestamp, '2025-12-10 20:15:00'::timestamp),
  (10, 'Electric Bill', -115, '2025-12-12 00:00:00'::timestamp, '2025-12-12 00:00:00'::timestamp, '2025-12-12 00:00:00'::timestamp),
  (10, 'Holiday Gifts - Best Buy', -186, '2025-12-15 13:22:00'::timestamp, '2025-12-15 13:22:00'::timestamp, '2025-12-15 13:22:00'::timestamp),
  (10, 'Coffee Shop', -6, '2025-12-18 09:00:00'::timestamp, '2025-12-18 09:00:00'::timestamp, '2025-12-18 09:00:00'::timestamp),
  (10, 'Grocery Store - Whole Foods', -102, '2025-12-19 18:30:00'::timestamp, '2025-12-19 18:30:00'::timestamp, '2025-12-19 18:30:00'::timestamp),
  (10, 'Gas Station - Chevron', -49, '2025-12-22 07:15:00'::timestamp, '2025-12-22 07:15:00'::timestamp, '2025-12-22 07:15:00'::timestamp),
  (10, 'Holiday Dinner - Restaurant', -122, '2025-12-24 19:00:00'::timestamp, '2025-12-24 19:00:00'::timestamp, '2025-12-24 19:00:00'::timestamp)
  ) AS t(transaction_type_lookup_code, description, amount, transaction_date, date_added, date_updated)
)
-- Insert all transactions
INSERT INTO "transaction" (statement_id, transaction_type_lookup_code, description, amount, transaction_date, date_added, date_updated)
SELECT 
  s.statement_id,
  t.transaction_type_lookup_code,
  t.description,
  t.amount,
  t.transaction_date,
  t.date_added,
  t.date_updated
FROM transaction_data t
JOIN statement_ids s ON s.row_num = t.stmt_num;

-- Summary:
-- Total statements: 3
-- Total transactions: 43
-- Credits: 7 transactions
-- Debits: 36 transactions
-- Note: Amounts are stored in dollars (e.g., 2500 = $2,500.00)
