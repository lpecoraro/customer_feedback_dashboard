import { parseUploadedFile, generateTemplateCSV } from './data.js';
import { initializeCharts, updateCharts } from './charts.js';
import { updateFeedbackTable } from './table.js';

// DOM Elements
const uploadBtn = document.getElementById('upload-btn');
const downloadTemplate = document.getElementById('download-template');
const infoIcon = document.querySelector('.info-icon');
const infoModal = document.getElementById('info-modal');

// Initialize dashboard
document.addEventListener('DOMContentLoaded', async () => {
  console.log('DOM fully loaded');
  initializeCharts();
  
  // Load and display mock data
  try {
    const response = await fetch('./assets/mockData2.csv');
    if (!response.ok) throw new Error('Failed to load mock data file');
    
    const csv = await response.text();
    const parsed = await new Promise((resolve, reject) => {
      Papa.parse(csv, {
        header: true,
        complete: (results) => {
          if (!results.data || results.data.length === 0) {
            reject(new Error('No data found in mock data file'));
          }
          resolve(results);
        },
        error: (error) => reject(error)
      });
    });
    
    const processedData = parsed.data.map(item => ({
      ...item,
      rating: parseFloat(item.rating),
      nps_score: parseFloat(item.nps_score),
      wait_time_min: parseFloat(item.wait_time_min)
    }));
    
    updateCharts(processedData);
    updateKPICards(processedData);
    updateFeedbackTable(processedData);
    console.log('Mock data loaded and dashboard updated');
  } catch (error) {
    console.error('Error loading mock data:', error);
    alert('Error loading initial data: ' + error.message);
  }
  
  // Info modal toggle
  infoIcon.addEventListener('click', () => {
    infoModal.style.display = 'flex';
  });

  infoModal.addEventListener('click', (e) => {
    if (e.target === infoModal) {
      infoModal.style.display = 'none';
    }
  });

  // Template download
  downloadTemplate.addEventListener('click', (e) => {
    e.preventDefault();
    const csvContent = generateTemplateCSV();
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'feedback_template.csv';
    a.click();
    URL.revokeObjectURL(url);
  });

  // File upload
  uploadBtn.addEventListener('click', () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv,.xlsx';
    
    input.onchange = async (e) => {
      const file = e.target.files[0];
      try {
        const data = await parseUploadedFile(file);
        updateCharts(data);
        updateKPICards(data);
        updateFeedbackTable(data);
        console.log('Data loaded successfully', data);
      } catch (error) {
        alert(`Error: ${error}`);
      }
    };
    
    input.click();
  });

  // Function to update KPI cards
  function updateKPICards(data) {
    if (!data || data.length === 0) return;

    const totalFeedback = data.length;
    const avgCSAT = (data.reduce((sum, item) => sum + parseFloat(item.rating), 0) / totalFeedback).toFixed(2);
    const avgWaitTime = (data.reduce((sum, item) => sum + parseFloat(item.wait_time_min), 0) / totalFeedback).toFixed(1);
    
    // Calculate NPS
    const promoters = data.filter(item => item.nps_score >= 9).length;
    const detractors = data.filter(item => item.nps_score <= 6).length;
    const nps = Math.round(((promoters - detractors) / totalFeedback) * 100);
    
    // Calculate sentiment
    const positivePercent = Math.round((data.filter(item => item.sentiment === 'positive').length / totalFeedback) * 100);

    try {
      document.getElementById('avg-csat').textContent = avgCSAT;
      document.getElementById('global-nps').textContent = nps;
      document.getElementById('feedback-volume').textContent = totalFeedback;
      document.getElementById('positive-sentiment').textContent = `${positivePercent}%`;
      document.getElementById('avg-wait-time').textContent = `${avgWaitTime} min`;
      console.log('KPI cards updated');
    } catch (error) {
      console.error('Error updating KPI cards:', error);
    }
  }
});