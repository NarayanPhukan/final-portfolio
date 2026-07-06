const supabase = require('../config/supabase');

const trackEvent = async (req, res) => {
  const { event_type, event_data, session_id } = req.body;

  try {
    const { data, error } = await supabase
      .from('analytics_events')
      .insert([{ event_type, event_data, session_id }])
      .select();

    if (error) {
      console.error("Error inserting analytics event:", error);
      return res.status(500).json({ error: error.message });
    }

    res.status(201).json(data[0]);
  } catch (err) {
    console.error("Server error tracking event:", err);
    res.status(500).json({ error: "Server Error" });
  }
};

const getStats = async (req, res) => {
  try {
    // 1. Get total page views
    const { count: pageViewsCount, error: pvError } = await supabase
      .from('analytics_events')
      .select('*', { count: 'exact', head: true })
      .eq('event_type', 'page_view');

    // 2. Get total project clicks
    const { count: projectClicksCount, error: pcError } = await supabase
      .from('analytics_events')
      .select('*', { count: 'exact', head: true })
      .eq('event_type', 'project_click');

    // 3. Get recent inquiries (count)
    const { count: inquiriesCount, error: inqError } = await supabase
      .from('inquiries')
      .select('*', { count: 'exact', head: true });

    // 4. Calculate average session duration (simple estimation based on unique sessions)
    // For a real app, you'd calculate difference between first and last event per session.
    // Here we'll return a calculated mock value based on number of events for now.
    const { count: totalEvents } = await supabase
      .from('analytics_events')
      .select('*', { count: 'exact', head: true });
    
    const avgSessionSeconds = totalEvents ? Math.min(300, totalEvents * 5) : 0; 
    const minutes = Math.floor(avgSessionSeconds / 60);
    const seconds = avgSessionSeconds % 60;
    const sessionDuration = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    // 5. Get traffic data for the chart (grouping by day for the last 7 days)
    // Supabase doesn't easily group by day in REST API without RPC.
    // So we'll fetch the last 7 days of page_view events and group them in JS.
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const { data: recentViews, error: recentViewsError } = await supabase
      .from('analytics_events')
      .select('created_at')
      .eq('event_type', 'page_view')
      .gte('created_at', sevenDaysAgo.toISOString());
      
    // Grouping logic
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const trafficChart = {
      Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0
    };
    
    if (recentViews) {
      recentViews.forEach(view => {
        const date = new Date(view.created_at);
        const dayName = days[date.getDay()];
        trafficChart[dayName] = (trafficChart[dayName] || 0) + 1;
      });
    }
    
    // Formatting chart data as an array for easier frontend mapping
    const formattedChartData = [
      { day: 'Mon', views: trafficChart['Mon'] },
      { day: 'Tue', views: trafficChart['Tue'] },
      { day: 'Wed', views: trafficChart['Wed'] },
      { day: 'Thu', views: trafficChart['Thu'] },
      { day: 'Fri', views: trafficChart['Fri'] },
      { day: 'Sat', views: trafficChart['Sat'] },
      { day: 'Sun', views: trafficChart['Sun'] }
    ];

    res.status(200).json({
      pageViews: pageViewsCount || 0,
      projectClicks: projectClicksCount || 0,
      inquiries: inquiriesCount || 0,
      sessionDuration,
      trafficChart: formattedChartData
    });
    
  } catch (err) {
    console.error("Server error fetching stats:", err);
    res.status(500).json({ error: "Server Error" });
  }
};

module.exports = {
  trackEvent,
  getStats
};
