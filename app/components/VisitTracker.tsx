'use client';

import { useEffect } from 'react';

export default function VisitTracker() {
  useEffect(() => {
    if (!sessionStorage.getItem('visit_tracked')) {
      fetch('/api/analytics/visit', { method: 'POST' });
      sessionStorage.setItem('visit_tracked', '1');
    }
  }, []);

  return null;
}
