// Data validation and parsing functions
const REQUIRED_COLUMNS = [
  'id', 'date', 'region', 'product_category', 
  'rating', 'nps_score', 'sentiment', 
  'comment', 'wait_time_min', 'loyalty_member'
];

function parseUploadedFile(file) {
  return new Promise((resolve, reject) => {
    const fileType = file.name.split('.').pop().toLowerCase();
    
    if (fileType === 'csv') {
      Papa.parse(file, {
        header: true,
        complete: (results) => {
          if (validateDataStructure(results.meta.fields)) {
            resolve(results.data);
          } else {
            reject('Invalid file structure. Missing required columns.');
          }
        },
        error: (error) => reject(error.message)
      });
    } else if (fileType === 'xlsx') {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: 'array' });
          const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
          const jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
          
          if (validateDataStructure(jsonData[0])) {
            resolve(jsonData.slice(1).map(row => {
              return jsonData[0].reduce((obj, key, i) => {
                obj[key] = row[i];
                return obj;
              }, {});
            }));
          } else {
            reject('Invalid file structure. Missing required columns.');
          }
        } catch (error) {
          reject(error.message);
        }
      };
      reader.readAsArrayBuffer(file);
    } else {
      reject('Unsupported file type. Please upload CSV or XLSX.');
    }
  });
}

function validateDataStructure(headers) {
  return REQUIRED_COLUMNS.every(col => headers.includes(col));
}

function generateTemplateCSV() {
  const headers = REQUIRED_COLUMNS.join(',');
  return `data:text/csv;charset=utf-8,${headers}\n`;
}

// Will be exported to main.js
export { parseUploadedFile, generateTemplateCSV };