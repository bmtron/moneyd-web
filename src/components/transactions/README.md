# Transaction Table Component

A comprehensive React component for displaying financial transaction data in a sortable, filterable table format.

## Features

- **Sortable columns**: Click on column headers to sort by date, description, type, or amount
- **Multiple filters**: Search by description, filter by institution, transaction type, and date range
- **Summary statistics**: Display total transactions, credits, debits, and net amount
- **Pagination**: Navigate through large datasets with configurable items per page
- **Responsive styling**: Clean, professional CSS modules-based design
- **TypeScript support**: Full type safety with interfaces matching your database schema

## Installation

The component is already set up in your project. No additional dependencies required beyond your existing React setup.

## Usage

### Basic Usage

```tsx
import { TransactionTable } from '@/components/transactions';

function MyPage() {
  return <TransactionTable />;
}
```

### Filter by Statement

```tsx
import { TransactionTable } from '@/components/transactions';

function MyPage() {
  return <TransactionTable statementId={123} />;
}
```

## API Integration (TODO)

The component currently uses stub data. To connect it to your backend:

### 1. Update `fetchTransactions` function

Replace the stub in [TransactionTable.tsx](TransactionTable.tsx#L68-L101) with your actual API call:

```tsx
const fetchTransactions = async (_statementId?: number): Promise<TransactionWithDetails[]> => {
  const url = _statementId ? `/api/transactions?statement_id=${_statementId}` : '/api/transactions';

  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch transactions');

  return response.json();
};
```

### 2. Update `fetchInstitutions` function

Replace the stub in [TransactionTable.tsx](TransactionTable.tsx#L103-L112) with your actual API call:

```tsx
const fetchInstitutions = async (): Promise<Institution[]> => {
  const response = await fetch('/api/institutions');
  if (!response.ok) throw new Error('Failed to fetch institutions');

  return response.json();
};
```

### 3. Update `fetchTransactionTypes` function

Replace the stub in [TransactionTable.tsx](TransactionTable.tsx#L114-L126) with your actual API call:

```tsx
const fetchTransactionTypes = async (): Promise<TransactionTypeLookup[]> => {
  const response = await fetch('/api/transaction-types');
  if (!response.ok) throw new Error('Failed to fetch transaction types');

  return response.json();
};
```

### Expected API Response Format

The component expects your API to return data in the following format:

#### Transactions Endpoint

```json
[
  {
    "transaction_id": 1,
    "statement_id": 1,
    "transaction_type_lookup_code": 1,
    "description": "Grocery Store",
    "amount": -125.5,
    "transaction_date": "2025-12-20T10:30:00Z",
    "date_added": "2025-12-20T10:30:00Z",
    "date_updated": "2025-12-20T10:30:00Z",
    "institution_name": "Chase Bank",
    "transaction_type_description": "Debit"
  }
]
```

#### Institutions Endpoint

```json
[
  {
    "institution_id": 1,
    "name": "Chase Bank",
    "date_added": "2025-01-01T00:00:00Z"
  }
]
```

#### Transaction Types Endpoint

```json
[
  {
    "transaction_type_lookup_code": 1,
    "description": "Debit"
  },
  {
    "transaction_type_lookup_code": 2,
    "description": "Credit"
  }
]
```

## Database Schema

This component is based on the following database tables:

- `institution`: Financial institutions
- `banking_user`: User accounts
- `statement`: Account statements
- `transaction_type_lookup`: Types of transactions
- `transaction`: Individual transactions

See [initial_schema.sql](../../initial_schema.sql) for the complete schema.

## Customization

### Styling

Modify [TransactionTable.module.css](TransactionTable.module.css) to customize the appearance:

- `.table`: Main table styling
- `.amountPositive` / `.amountNegative`: Color coding for credits/debits
- `.filterInput` / `.filterSelect`: Filter control styling
- `.paginationButton`: Pagination button styling

### Pagination

Change the `itemsPerPage` constant in [TransactionTable.tsx](TransactionTable.tsx#L33) to adjust how many rows display per page (default: 20).

### Date/Currency Formatting

Modify the `formatDate` and `formatCurrency` functions in [TransactionTable.tsx](TransactionTable.tsx) to change formatting preferences.

## Props

| Prop          | Type     | Required | Default     | Description                                    |
| ------------- | -------- | -------- | ----------- | ---------------------------------------------- |
| `statementId` | `number` | No       | `undefined` | Filter transactions by a specific statement ID |

## Types

All TypeScript types are defined in [types.ts](types.ts):

- `Transaction`: Core transaction entity
- `TransactionWithDetails`: Extended transaction with joined data
- `Institution`: Financial institution entity
- `TransactionTypeLookup`: Transaction type reference
- `Statement`: Statement entity
- `BankingUser`: User entity

## File Structure

```
src/components/transactions/
├── TransactionTable.tsx          # Main component
├── TransactionTable.module.css   # Component styles
├── types.ts                      # TypeScript type definitions
├── index.ts                      # Barrel export
└── README.md                     # This file
```

## Notes

- All timestamps in the database should be in ISO 8601 format
- Negative amounts represent debits/expenses
- Positive amounts represent credits/income
- The component includes basic error handling and loading states
- Mock data is provided for development/testing purposes
