export function updateFeedbackTable(data) {
  if (!data || data.length === 0) return;

  const tableBody = document.querySelector('#feedback-table tbody');
  if (!tableBody) return;

  // Clear existing rows
  tableBody.innerHTML = '';

  // Add new rows
  data.forEach(item => {
    const row = document.createElement('tr');
    if (item.rating <= 2) row.classList.add('low-rating');
    
    row.innerHTML = `
      <td>${item.date}</td>
      <td>${item.region}</td>
      <td>${item.product_category}</td>
      <td>${item.rating}</td>
      <td>${item.nps_score}</td>
      <td>${item.sentiment}</td>
      <td>${item.comment}</td>
    `;
    
    tableBody.appendChild(row);
  });

  // Initialize filters
  const regionFilter = document.getElementById('region-filter');
  const sentimentFilter = document.getElementById('sentiment-filter');
  const searchFilter = document.getElementById('search-filter');

  function applyFilters() {
    const regionValue = regionFilter.value;
    const sentimentValue = sentimentFilter.value;
    const searchValue = searchFilter.value.toLowerCase();

    document.querySelectorAll('#feedback-table tbody tr').forEach(row => {
      const region = row.cells[1].textContent;
      const sentiment = row.cells[5].textContent;
      const comment = row.cells[6].textContent.toLowerCase();
      
      const regionMatch = !regionValue || region === regionValue;
      const sentimentMatch = !sentimentValue || sentiment === sentimentValue;
      const searchMatch = !searchValue || comment.includes(searchValue);
      
      row.style.display = (regionMatch && sentimentMatch && searchMatch) ? '' : 'none';
    });
  }

  regionFilter.addEventListener('change', applyFilters);
  sentimentFilter.addEventListener('change', applyFilters);
  searchFilter.addEventListener('input', applyFilters);

  console.log('Feedback table updated');
}