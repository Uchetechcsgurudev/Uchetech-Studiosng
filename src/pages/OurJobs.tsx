import React, { useEffect } from 'react';
import { Portfolio } from '../components/Portfolio';

export const OurJobs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      <Portfolio />
    </div>
  );
};
