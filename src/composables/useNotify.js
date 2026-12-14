import { useNotificationStore } from '../stores/notifications'

export function useNotify() {
  const store = useNotificationStore()
  return { notify: store.push }
}
