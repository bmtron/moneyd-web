import { TransactionTable } from '../transactions';
import styles from './TransactionsPage.module.css';

/**
 * Example page component demonstrating how to use the TransactionTable component
 *
 * TODO: Wire this up to your routing system
 */
export const TransactionsPage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>My Transactions</h1>

      {/* Display all transactions */}
      <TransactionTable />

      {/* Or display transactions for a specific statement */}
      {/* <TransactionTable statementId={123} /> */}
    </div>
  );
};
