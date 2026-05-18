import { useEffect, useState } from 'react';

export function useElapsedSeconds(startedAtIso: string | null | undefined): number {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!startedAtIso) return;
    const handle = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(handle);
  }, [startedAtIso]);

  if (!startedAtIso) return 0;
  const startedMs = new Date(startedAtIso).getTime();
  return Math.max(0, Math.floor((now - startedMs) / 1000));
}
