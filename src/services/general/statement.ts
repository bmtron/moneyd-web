import { get, post, type ApiResult } from '../api';

export interface Statement {
  statement_id: number;
  banking_user_id: number;
  institution_id: number;
  period_start: string;
  period_end: string;
  date_added: string;
}
export interface StatementResult {
  success: boolean;
  data?: Statement;
  error?: string;
}
export const getStatementsForUser = async (userId: string): Promise<ApiResult<Statement[]>> => {
  const endpoint = `/api/statements/user/${userId}`;
  const result = await get<Statement[]>(endpoint);

  return result;
};
