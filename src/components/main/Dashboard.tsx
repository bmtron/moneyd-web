import { useEffect, useState } from 'react';

import { useAuth } from '../../context/AuthContext';
import { getStatementsForUser, type Statement } from '../../services/general/statement';
import { Header } from '../layout';
import { TransactionTable } from '../transactions';

import styles from './Dashboard.module.css';
const Dashboard = () => {
  const { user } = useAuth();
  const [statements, setStatements] = useState<Statement[]>();
  const [apiError, setApiError] = useState<string>('');

  // TODO: Implement error handling
  useEffect(() => {
    const getStatements = async () => {
      if (user) {
        const res = await getStatementsForUser(user.id);
        if (res.success && res.data) {
          setStatements(res.data);
        } else {
          if (res.error !== null) {
            setApiError(res.error);
          } else {
            setApiError('Generic api error');
          }
        }
      }
    };
    void getStatements();
  }, [user]);

  return (
    <div className={styles.wrapper}>
      <Header />
      <div>
        <TransactionTable userId={user?.id} />
      </div>
    </div>
  );
};

export default Dashboard;
