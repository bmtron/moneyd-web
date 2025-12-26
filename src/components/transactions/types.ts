// Type definitions based on the database schema

export interface Institution {
  institution_id: number;
  name: string;
}

export interface BankingUser {
  banking_user_id: number;
  username: string;
  email: string;
}

export interface Statement {
  statement_id: number;
  banking_user_id: number;
  institution_id: number;
  period_start: string;
  period_end: string;
}

export interface TransactionTypeLookup {
  transaction_type_lookup_code: number;
  description: string;
}

export interface Transaction {
  transaction_id: number;
  statement_id: number;
  transaction_type_lookup_code: number;
  description: string;
  amount: number;
  transaction_date: string;
}

// Extended types with related data for display purposes
export interface TransactionWithDetails extends Transaction {
  institution_name?: string;
  transaction_type_description?: string;
  statement_period_start?: string;
  statement_period_end?: string;
}
