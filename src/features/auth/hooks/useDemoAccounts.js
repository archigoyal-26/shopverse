import { useQuery } from '@tanstack/react-query';
import { authKeys } from '@/config/queryKeys';
import { authService } from '../services/authService';

export function useDemoAccounts() {
  return useQuery({ queryKey: authKeys.demoAccounts(), queryFn: authService.getDemoAccounts, staleTime: Infinity });
}
