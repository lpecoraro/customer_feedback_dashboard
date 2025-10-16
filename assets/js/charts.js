// First define all base configurations
const baseChartConfig = {
  responsive: true,
  maintainAspectRatio: false,
  animation: { duration: 1000 },
  plugins: {
    legend: { position: 'top' },
    tooltip: { enabled: true }
  }
};

// Then define chart configurations
const chartConfigs = {
  sentimentBreakdown: {
    type: 'bar',
    data: {
      labels: ['Positive', 'Neutral', 'Negative'],
      datasets: [{
        label: 'Sentiment Distribution',
        data: [0, 0, 0],
        backgroundColor: ['#A4C3A2', '#C7B9A7', '#D97A7A'],
        borderColor: ['#8B6B4A', '#8B6B4A', '#8B6B4A'],
        borderWidth: 1
      }]
    },
    options: {
      ...baseChartConfig,
      plugins: {
        ...baseChartConfig.plugins,
        title: { display: true, text: 'Sentiment Breakdown', font: { size: 16 } }
      },
      scales: { 
        y: { 
          beginAtZero: true, 
          max: 100,
          title: { display: true, text: 'Percentage' }
        },
        x: {
          title: { display: true, text: 'Sentiment' }
        }
      }
    }
  },
  csatTrend: {
    type: 'line',
    data: {
      labels: [],
      datasets: [{
        label: 'CSAT',
        data: [],
        borderColor: '#8B6B4A',
        backgroundColor: 'rgba(139, 107, 74, 0.1)',
        tension: 0.1,
        fill: true
      }]
    },
    options: {
      ...baseChartConfig,
      plugins: {
        ...baseChartConfig.plugins,
        title: { display: true, text: 'CSAT Trend Over Time' }
      },
      scales: { y: { beginAtZero: false, min: 1, max: 5 } }
    }
  },
  npsTrend: {
    type: 'line',
    data: {
      labels: [],
      datasets: [{
        label: 'Global NPS',
        data: [],
        borderColor: '#A4C3A2',
        backgroundColor: 'rgba(164, 195, 162, 0.1)',
        tension: 0.1,
        fill: true
      }]
    },
    options: {
      ...baseChartConfig,
      plugins: {
        ...baseChartConfig.plugins,
        title: { display: true, text: 'Global NPS Trend' }
      },
      scales: { y: { min: -100, max: 100 } }
    }
  },
  ratingDistribution: {
    type: 'bar',
    data: {
      labels: ['1', '2', '3', '4', '5'],
      datasets: [{
        label: 'Rating Count',
        data: [0, 0, 0, 0, 0],
        backgroundColor: '#8B6B4A'
      }]
    },
    options: {
      ...baseChartConfig,
      plugins: {
        ...baseChartConfig.plugins,
        title: { display: true, text: 'Rating Distribution' }
      }
    }
  },
  csatByRegion: {
    type: 'bar',
    data: {
      labels: ['North', 'South', 'East', 'West'],
      datasets: [{
        label: 'CSAT',
        data: [0, 0, 0, 0],
        backgroundColor: '#8B6B4A'
      }]
    },
    options: {
      ...baseChartConfig,
      indexAxis: 'y',
      plugins: {
        ...baseChartConfig.plugins,
        title: { display: true, text: 'CSAT by Region' }
      },
      scales: { x: { beginAtZero: false, min: 1, max: 5 } }
    }
  },
  npsByRegion: {
    type: 'bar',
    data: {
      labels: ['North', 'South', 'East', 'West'],
      datasets: [{
        label: 'NPS',
        data: [0, 0, 0, 0],
        backgroundColor: '#A4C3A2'
      }]
    },
    options: {
      ...baseChartConfig,
      indexAxis: 'y',
      plugins: {
        ...baseChartConfig.plugins,
        title: { display: true, text: 'NPS by Region' }
      },
      scales: { x: { min: -100, max: 100 } }
    }
  },
  volumeByRegion: {
    type: 'bar',
    data: {
      labels: ['North', 'South', 'East', 'West'],
      datasets: [{
        label: 'Feedback Volume',
        data: [0, 0, 0, 0],
        backgroundColor: '#C7B9A7'
      }]
    },
    options: {
      ...baseChartConfig,
      plugins: {
        ...baseChartConfig.plugins,
        title: { display: true, text: 'Feedback Volume by Region' }
      }
    }
  },
  sentimentByRegion: {
    type: 'bar',
    data: {
      labels: ['North', 'South', 'East', 'West'],
      datasets: [
        {
          label: 'Positive',
          data: [0, 0, 0, 0],
          backgroundColor: '#A4C3A2'
        },
        {
          label: 'Neutral',
          data: [0, 0, 0, 0],
          backgroundColor: '#C7B9A7'
        },
        {
          label: 'Negative',
          data: [0, 0, 0, 0],
          backgroundColor: '#D97A7A'
        }
      ]
    },
    options: {
      ...baseChartConfig,
      plugins: {
        ...baseChartConfig.plugins,
        title: { display: true, text: 'Sentiment by Region' }
      },
      scales: {
        x: { stacked: true },
        y: { stacked: true }
      }
    }
  }
};

let chartInstances = {};

function initializeCharts() {
  console.log('Initializing charts...');
  
  try {
    // Initialize all charts
    chartInstances.sentimentBreakdown = new Chart(
      document.getElementById('sentimentChart'),
      chartConfigs.sentimentBreakdown
    );
    
    chartInstances.csatTrend = new Chart(
      document.getElementById('csatTrendChart'),
      chartConfigs.csatTrend
    );
    chartInstances.npsTrend = new Chart(
      document.getElementById('npsTrendChart'),
      chartConfigs.npsTrend
    );
    
    chartInstances.ratingDistribution = new Chart(
      document.getElementById('ratingChart'),
      chartConfigs.ratingDistribution
    );
    
    // Initialize all regional analysis charts
    chartInstances.csatByRegion = new Chart(
      document.getElementById('regionChart'),
      chartConfigs.csatByRegion
    );
    chartInstances.npsByRegion = new Chart(
      document.getElementById('npsRegionChart'),
      chartConfigs.npsByRegion
    );
    chartInstances.volumeByRegion = new Chart(
      document.getElementById('volumeRegionChart'),
      chartConfigs.volumeByRegion
    );
    chartInstances.sentimentByRegion = new Chart(
      document.getElementById('sentimentRegionChart'),
      chartConfigs.sentimentByRegion
    );

    console.log('All charts initialized successfully');
  } catch (error) {
    console.error('Chart initialization error:', error);
  }
}

function updateCharts(data) {
  console.log('updateCharts called with data:', data);
  if (!data || data.length === 0) {
    console.log('No data provided to updateCharts');
    return;
  }

  // Calculate metrics
  const totalFeedback = data.length;
  const avgCSAT = (data.reduce((sum, item) => sum + parseFloat(item.rating), 0) / totalFeedback).toFixed(2);
  const avgWaitTime = (data.reduce((sum, item) => sum + parseFloat(item.wait_time_min), 0) / totalFeedback).toFixed(1);
  
  // Calculate NPS
  const promoters = data.filter(item => item.nps_score >= 9).length;
  const detractors = data.filter(item => item.nps_score <= 6).length;
  const nps = Math.round(((promoters - detractors) / totalFeedback) * 100);
  
  // Calculate sentiment distribution
  const sentimentCounts = {
    positive: data.filter(item => item.sentiment === 'positive').length,
    neutral: data.filter(item => item.sentiment === 'neutral').length,
    negative: data.filter(item => item.sentiment === 'negative').length
  };

  // Calculate rating distribution
  const ratingCounts = [1, 2, 3, 4, 5].map(rating => 
    data.filter(item => Math.floor(item.rating) === rating).length
  );

  // Group by region
  const regions = ['North', 'South', 'East', 'West'];
  
  // CSAT by region
  const csatByRegion = regions.map(region => {
    const regionData = data.filter(item => item.region === region);
    return regionData.length > 0 
      ? (regionData.reduce((sum, item) => sum + parseFloat(item.rating), 0) / regionData.length).toFixed(2)
      : 0;
  });

  // NPS by region
  const npsByRegion = regions.map(region => {
    const regionData = data.filter(item => item.region === region);
    if (regionData.length === 0) return 0;
    
    const promoters = regionData.filter(item => item.nps_score >= 9).length;
    const detractors = regionData.filter(item => item.nps_score <= 6).length;
    return Math.round(((promoters - detractors) / regionData.length) * 100);
  });

  // Volume by region
  const volumeByRegion = regions.map(region => 
    data.filter(item => item.region === region).length
  );

  // Sentiment by region
  const sentimentByRegion = regions.map(region => {
    const regionData = data.filter(item => item.region === region);
    return {
      positive: regionData.filter(item => item.sentiment === 'positive').length,
      neutral: regionData.filter(item => item.sentiment === 'neutral').length,
      negative: regionData.filter(item => item.sentiment === 'negative').length
    };
  });

  // Update charts
  console.log('Updating sentiment chart with data:', sentimentCounts);
  chartInstances.sentimentBreakdown.data.datasets[0].data = [
    Math.round(sentimentCounts.positive / totalFeedback * 100),
    Math.round(sentimentCounts.neutral / totalFeedback * 100),
    Math.round(sentimentCounts.negative / totalFeedback * 100)
  ];
  chartInstances.sentimentBreakdown.update();
  console.log('Sentiment chart updated');

  console.log('Updating rating chart with data:', ratingCounts);
  chartInstances.ratingDistribution.data.datasets[0].data = ratingCounts;
  chartInstances.ratingDistribution.update();
  console.log('Rating chart updated');

  // Update regional analysis charts
  console.log('Updating regional analysis charts');
  chartInstances.csatByRegion.data.datasets[0].data = csatByRegion;
  chartInstances.csatByRegion.update();
  
  chartInstances.npsByRegion.data.datasets[0].data = npsByRegion;
  chartInstances.npsByRegion.update();
  
  chartInstances.volumeByRegion.data.datasets[0].data = volumeByRegion;
  chartInstances.volumeByRegion.update();
  
  chartInstances.sentimentByRegion.data.datasets[0].data = regions.map(r => sentimentByRegion[regions.indexOf(r)].positive);
  chartInstances.sentimentByRegion.data.datasets[1].data = regions.map(r => sentimentByRegion[regions.indexOf(r)].neutral);
  chartInstances.sentimentByRegion.data.datasets[2].data = regions.map(r => sentimentByRegion[regions.indexOf(r)].negative);
  chartInstances.sentimentByRegion.update();
  
  console.log('All regional charts updated');

  // Update trend charts
  console.log('Updating trend charts');
  chartInstances.csatTrend.data.labels = Array.from({length: 12}, (_, i) => `Week ${i+1}`);
  chartInstances.csatTrend.data.datasets[0].data = Array.from({length: 12}, () => avgCSAT);
  chartInstances.csatTrend.update();
  
  chartInstances.npsTrend.data.labels = Array.from({length: 12}, (_, i) => `Week ${i+1}`);
  chartInstances.npsTrend.data.datasets[0].data = Array.from({length: 12}, () => nps);
  chartInstances.npsTrend.update();
  
  console.log('Trend charts updated');
}

export { initializeCharts, updateCharts };