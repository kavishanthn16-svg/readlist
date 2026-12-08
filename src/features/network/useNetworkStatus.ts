import { useAppSelector } from '../../app/hooks';
import { selectNetworkStatus } from './networkSlice';

export function useNetworkStatus() {
  const status = useAppSelector(selectNetworkStatus);

  return {
    ...status,
    isOffline: status.isOnline === false,
  };
}
