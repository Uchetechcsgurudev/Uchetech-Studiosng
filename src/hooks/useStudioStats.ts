import { useState, useEffect } from 'react';

export const useStudioStats = () => {
  const [stats, setStats] = useState({
    activeUsers: 18,
    totalVisits: 0,
    leadsCount: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/stats');
        if (!res.ok) return;
        const data = await res.json();
        if (data && typeof data.activeUsers === 'number') {
          setStats({
            activeUsers: data.activeUsers ?? 18,
            totalVisits: data.totalVisits ?? 0,
            leadsCount: data.leadsCount ?? 0
          });
        }
      } catch (e) {
        // Silently keep default stats if server is busy or restarting
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  return stats;
};
