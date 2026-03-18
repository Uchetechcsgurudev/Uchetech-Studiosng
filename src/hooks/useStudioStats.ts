import { useState, useEffect } from 'react';

export const useStudioStats = () => {
  const [stats, setStats] = useState({
    activeUsers: 0,
    totalVisits: 0,
    leadsCount: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/stats');
        const data = await res.json();
        setStats(data);
      } catch (e) {
        console.error("Failed to fetch stats");
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  return stats;
};
