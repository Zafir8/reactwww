export function uploadCsv(file) {
  return new Promise((resolve, reject) => {
    if (!file || !(file instanceof File)) {
      reject(new Error("Invalid file provided."));
      return;
    }

    const reader = new FileReader();

    reader.onload = (event) => {
      const csvContent = event.target.result;
      try {
        const lines = csvContent.split('\n').filter(line => line.trim() !== '');
        if (lines.length === 0) {
          resolve([]);
          return;
        }

        const header = lines[0].split(',').map(h => h.trim());
        const data = [];

        for (let i = 1; i < lines.length; i++) {
          const values = lines[i].split(',').map(v => v.trim());
          const row = {};
          header.forEach((key, index) => {
            row[key] = values[index] !== undefined ? values[index] : null;
          });
          data.push(row);
        }
        resolve(data);
      } catch (error) {
        reject(new Error("Error parsing CSV data: " + error.message));
      }
    };

    reader.onerror = (error) => {
      reject(new Error("Error reading file: " + error.message));
    };

    reader.readAsText(file);
  });
}