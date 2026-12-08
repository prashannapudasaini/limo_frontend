import { useCallback, useEffect, useRef, useState } from 'react';
import { getNotificationSummary, markNotificationsRead } from '../../services/api';

const POLL_MS = 25000;
const EMPTY = { unread_total: 0, unread_by_type: {}, items: [] };

// Polls the per-user unread summary every 25s, pauses while the tab is hidden,
// refreshes immediately when the tab becomes visible again.
export default function useNotifications() {
  const [summary, setSummary] = useState(EMPTY);
  const [available, setAvailable] = useState(true);
  const timer = useRef(null);

  const refresh = useCallback(async () => {
    try {
      const data = await getNotificationSummary();
      setSummary({ ...EMPTY, ...data });
      setAvailable(true);
    } catch (err) {
      // 404 = backend without the notifications module yet: hide badges, keep polling cheap
      if (err?.response?.status === 404) setAvailable(false);
    }
  }, []);

  useEffect(() => {
    const start = () => {
      if (timer.current) return;
      timer.current = setInterval(refresh, POLL_MS);
    };
    const stop = () => {
      clearInterval(timer.current);
      timer.current = null;
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else {
        refresh();
        start();
      }
    };
    refresh();
    if (!document.hidden) start();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [refresh]);

  const markRead = useCallback(
    async (opts) => {
      try {
        await markNotificationsRead(opts);
      } finally {
        refresh();
      }
    },
    [refresh]
  );

  return { ...summary, available, refresh, markRead };
}
