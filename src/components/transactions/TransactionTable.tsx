import { useState, useEffect, useMemo } from 'react';

import { get, post } from '../../services/api';

import styles from './TransactionTable.module.css';
import type {
  TransactionWithDetails,
  Institution,
  TransactionTypeLookup,
  Statement,
} from './types';

interface TransactionTableProps {
  statementId?: number; // Optional: filter by specific statement
  userId: string | undefined;
}

const DEBIT = 10;
const CREDIT = 20;

type SortField = 'transaction_date' | 'amount' | 'description' | 'transaction_type_description';
type SortDirection = 'asc' | 'desc';

export const TransactionTable = ({ userId, statementId }: TransactionTableProps) => {
  const [transactions, setTransactions] = useState<TransactionWithDetails[]>([]);
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [statements, setStatements] = useState<Statement[]>([]);
  const [transactionTypes, setTransactionTypes] = useState<TransactionTypeLookup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filtering state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInstitution, setSelectedInstitution] = useState<string>('all');
  const [selectedTransactionType, setSelectedTransactionType] = useState<string>('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Sorting state
  const [sortField, setSortField] = useState<SortField>('transaction_date');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  useEffect(() => {
    void fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statementId]);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      // TODO: Replace these with actual API calls to your backend
      // Example API endpoints (adjust based on your API structure):
      // - GET /api/transactions?statement_id=${statementId}
      // - GET /api/institutions
      // - GET /api/transaction-types

      // STUB: Simulated API calls
      const [transactionsData, institutionsData, typesData, statementsData] = await Promise.all([
        fetchTransactions(statementId),
        fetchInstitutions(),
        fetchTransactionTypes(),
        fetchStatements(),
      ]);

      const formattedTransactionData = formatTransactionData(
        transactionsData,
        institutionsData,
        typesData,
        statementsData
      );
      setTransactions(formattedTransactionData);
      setInstitutions(institutionsData);
      setTransactionTypes(typesData);
      setStatements(statementsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const formatTransactionData = (
    transactionsData: TransactionWithDetails[],
    institutionsData: Institution[],
    typesData: TransactionTypeLookup[],
    statementsData: Statement[]
  ): TransactionWithDetails[] => {
    return transactionsData.map((transaction) => ({
      ...transaction,
      amount: transaction.amount / 100,
      institution_name: institutionsData.find(
        (i) =>
          i.institution_id ===
          statementsData.find((s) => s.statement_id === transaction.statement_id)?.institution_id
      )?.name,
      transaction_type_description: typesData.find(
        (t) => t.transaction_type_lookup_code === transaction.transaction_type_lookup_code
      )?.description,
    }));
  };
  const fetchStatements = async (): Promise<Statement[]> => {
    if (userId !== undefined) {
      const endpoint = `/api/statements/user/${userId}`;
      const response = await get<Statement[]>(endpoint);
      if (response.success && response.data) {
        return response.data;
      } else {
        console.error('Error fetching transactions.');
        return [];
      }
    } else {
      return [];
    }
  };
  // TODO: Implement actual API call
  const fetchTransactions = async (_statementId?: number): Promise<TransactionWithDetails[]> => {
    // STUB: Replace with actual fetch call
    // const response = await fetch(`/api/transactions${_statementId ? `?statement_id=${_statementId}` : ''}`);
    // const data = await response.json();
    // return data;
    if (userId !== undefined) {
      const endpoint = `/api/transactions/user/${userId}`;
      const response = await get<TransactionWithDetails[]>(endpoint);
      if (response.success && response.data) {
        // Use map() to transform each item and return a new array
        return response.data;
      } else {
        console.error('Error fetching transactions.');
        return [];
        // throw error, log to console for now
      }
    } else {
      return [];
    }
  };

  // TODO: Implement actual API call
  const fetchInstitutions = async (): Promise<Institution[]> => {
    // STUB: Replace with actual fetch call
    // const response = await fetch('/api/institutions');
    // return response.json();
    const endpoint = '/api/institutions';
    const response = await get<Institution[]>(endpoint);
    if (response.success && response.data) {
      return response.data;
    } else {
      console.error('Error fetching institutions');
      return [];
    }
  };

  // TODO: Implement actual API call
  const fetchTransactionTypes = async (): Promise<TransactionTypeLookup[]> => {
    // STUB: Replace with actual fetch call
    // const response = await fetch('/api/transaction-types');
    // return response.json();
    const endpoint = '/api/transactiontypes';
    const response = await get<TransactionTypeLookup[]>(endpoint);

    if (response.success && response.data) {
      return response.data;
    } else {
      console.error('Error fetching transaction types');
      return [];
    }
  };

  // Filtering logic
  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      // Search filter
      if (searchTerm && !transaction.description.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }

      // Institution filter
      if (selectedInstitution !== 'all' && transaction.institution_name !== selectedInstitution) {
        return false;
      }

      // Transaction type filter
      if (
        selectedTransactionType !== 'all' &&
        transaction.transaction_type_description !== selectedTransactionType
      ) {
        return false;
      }

      // Date range filter
      if (dateFrom && new Date(transaction.transaction_date) < new Date(dateFrom)) {
        return false;
      }
      if (dateTo && new Date(transaction.transaction_date) > new Date(dateTo)) {
        return false;
      }

      return true;
    });
  }, [transactions, searchTerm, selectedInstitution, selectedTransactionType, dateFrom, dateTo]);

  // Sorting logic
  const sortedTransactions = useMemo(() => {
    const sorted = [...filteredTransactions];
    sorted.sort((a, b) => {
      // Get values based on sort field
      const getFieldValue = (
        transaction: TransactionWithDetails,
        field: SortField
      ): string | number | undefined => {
        switch (field) {
          case 'transaction_date':
            return transaction.transaction_date;
          case 'amount':
            return transaction.amount;
          case 'description':
            return transaction.description;
          case 'transaction_type_description':
            return transaction.transaction_type_description;
          default:
            return undefined;
        }
      };

      let aValue: string | number | undefined = getFieldValue(a, sortField);
      let bValue: string | number | undefined = getFieldValue(b, sortField);

      if (sortField === 'transaction_date') {
        aValue = new Date(aValue as string).getTime();
        bValue = new Date(bValue as string).getTime();
      }

      if (aValue !== undefined && bValue !== undefined && aValue < bValue) {
        return sortDirection === 'asc' ? -1 : 1;
      }
      if (aValue !== undefined && bValue !== undefined && aValue > bValue) {
        return sortDirection === 'asc' ? 1 : -1;
      }
      return 0;
    });
    return sorted;
  }, [filteredTransactions, sortField, sortDirection]);

  // Pagination logic
  const paginatedTransactions = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedTransactions.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedTransactions, currentPage]);

  const totalPages = Math.ceil(sortedTransactions.length / itemsPerPage);

  // Summary calculations
  const summary = useMemo(() => {
    const total = filteredTransactions.reduce((sum, t) => {
      if (t.transaction_type_lookup_code === CREDIT) {
        return sum + t.amount; // Credit - add
      } else {
        return sum - Math.abs(t.amount); // Debit - subtract
      }
    }, 0);

    //    const total = filteredTransactions.reduce((sum, t) => t.transaction_type_lookup_code === transactionTypes.find((tt) => tt.description === "CREDIT")?.transaction_type_lookup_code) ? (sum + t.amount, 0) : (sum - t.));

    const credits = filteredTransactions
      .filter(
        (t) =>
          t.transaction_type_lookup_code ===
          transactionTypes.find((tt) => tt.description === 'CREDIT')?.transaction_type_lookup_code
      )
      .reduce((sum, t) => sum + t.amount, 0);
    const debits = filteredTransactions
      .filter(
        (t) =>
          t.transaction_type_lookup_code ===
          transactionTypes.find((tt) => tt.description === 'DEBIT')?.transaction_type_lookup_code
      )
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    return { total, credits, debits, count: filteredTransactions.length };
  }, [filteredTransactions, transactionTypes]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return <div className={styles.loading}>Loading transactions...</div>;
  }

  if (error) {
    return <div className={styles.error}>Error: {error}</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Transactions</h2>
      </div>

      {/* Filters */}
      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Search</label>
          <input
            type='text'
            className={styles.filterInput}
            placeholder='Search descriptions...'
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
            }}
          />
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Institution</label>
          <select
            className={styles.filterSelect}
            value={selectedInstitution}
            onChange={(e) => {
              setSelectedInstitution(e.target.value);
            }}
          >
            <option value='all'>All Institutions</option>
            {institutions.map((inst) => (
              <option key={inst.institution_id} value={inst.name}>
                {inst.name}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Transaction Type</label>
          <select
            className={styles.filterSelect}
            value={selectedTransactionType}
            onChange={(e) => {
              setSelectedTransactionType(e.target.value);
            }}
          >
            <option value='all'>All Types</option>
            {transactionTypes.map((type) => (
              <option key={type.transaction_type_lookup_code} value={type.description}>
                {type.description}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>From Date</label>
          <input
            type='date'
            className={styles.filterInput}
            value={dateFrom}
            onChange={(e) => {
              setDateFrom(e.target.value);
            }}
          />
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>To Date</label>
          <input
            type='date'
            className={styles.filterInput}
            value={dateTo}
            onChange={(e) => {
              setDateTo(e.target.value);
            }}
          />
        </div>
      </div>

      {/* Summary */}
      <div className={styles.tableWrapper}>
        <div className={styles.summary}>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Total Transactions</span>
            <span className={styles.summaryValue}>{summary.count}</span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Credits</span>
            <span className={styles.summaryValue}>{formatCurrency(summary.credits)}</span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Debits</span>
            <span className={styles.summaryValue}>{formatCurrency(summary.debits)}</span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Net</span>
            <span className={styles.summaryValue}>{formatCurrency(summary.total)}</span>
          </div>
        </div>

        {/* Table */}
        {paginatedTransactions.length === 0 ? (
          <div className={styles.noData}>No transactions found</div>
        ) : (
          <>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th
                    className={styles.sortable}
                    onClick={() => {
                      handleSort('transaction_date');
                    }}
                  >
                    Date
                    {sortField === 'transaction_date' && (
                      <span className={styles.sortIcon}>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </th>
                  <th
                    className={styles.sortable}
                    onClick={() => {
                      handleSort('description');
                    }}
                  >
                    Description
                    {sortField === 'description' && (
                      <span className={styles.sortIcon}>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </th>
                  <th
                    className={styles.sortable}
                    onClick={() => {
                      handleSort('transaction_type_description');
                    }}
                  >
                    Type
                    {sortField === 'transaction_type_description' && (
                      <span className={styles.sortIcon}>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </th>
                  <th>Institution</th>
                  <th
                    className={styles.sortable}
                    onClick={() => {
                      handleSort('amount');
                    }}
                  >
                    Amount
                    {sortField === 'amount' && (
                      <span className={styles.sortIcon}>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedTransactions.map((transaction) => (
                  <tr key={transaction.transaction_id}>
                    <td>{formatDate(transaction.transaction_date)}</td>
                    <td>{transaction.description}</td>
                    <td>{transaction.transaction_type_description || 'N/A'}</td>
                    <td>{transaction.institution_name || 'N/A'}</td>
                    <td
                      className={
                        transaction.transaction_type_lookup_code === CREDIT
                          ? styles.amountPositive
                          : styles.amountNegative
                      }
                    >
                      {formatCurrency(transaction.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            <div className={styles.pagination}>
              <div className={styles.paginationInfo}>
                Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
                {Math.min(currentPage * itemsPerPage, sortedTransactions.length)} of{' '}
                {sortedTransactions.length} transactions
              </div>
              <div className={styles.paginationButtons}>
                <button
                  className={styles.paginationButton}
                  onClick={() => {
                    setCurrentPage(1);
                  }}
                  disabled={currentPage === 1}
                >
                  First
                </button>
                <button
                  className={styles.paginationButton}
                  onClick={() => {
                    setCurrentPage(currentPage - 1);
                  }}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                <span className={styles.paginationInfo}>
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  className={styles.paginationButton}
                  onClick={() => {
                    setCurrentPage(currentPage + 1);
                  }}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
                <button
                  className={styles.paginationButton}
                  onClick={() => {
                    setCurrentPage(totalPages);
                  }}
                  disabled={currentPage === totalPages}
                >
                  Last
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
