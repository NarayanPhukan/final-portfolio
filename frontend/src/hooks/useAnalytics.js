import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Simple unique ID generator for sessions
const generateSessionId = () => {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};

export const useAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    let sessionId = sessionStorage.getItem('analytics_session_id');
    if (!sessionId) {
      sessionId = generateSessionId();
      sessionStorage.setItem('analytics_session_id', sessionId);
    }

    // Don't track admin pages to avoid skewing stats
    if (location.pathname.startsWith('/admin') || location.pathname.startsWith('/login')) {
      return;
    }

    const trackPageView = async () => {
      try {
        await fetch('https://final-portfolio-beryl-two.vercel.app/api/analytics/track', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            event_type: 'page_view',
            event_data: { path: location.pathname },
            session_id: sessionId
          })
        });
      } catch (err) {
        console.error('Analytics tracking failed:', err);
      }
    };

    trackPageView();
  }, [location.pathname]);
};

// Helper function to track specific events like project clicks
export const trackEvent = async (eventType, eventData = {}) => {
  try {
    const sessionId = sessionStorage.getItem('analytics_session_id') || 'unknown';
    await fetch('https://final-portfolio-beryl-two.vercel.app/api/analytics/track', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        event_type: eventType,
        event_data: eventData,
        session_id: sessionId
      })
    });
  } catch (err) {
    console.error('Event tracking failed:', err);
  }
};
