import { useState, useRef } from 'react'
import './App.css';
import { uploadCsv } from '/home/user/reactwww/src/csvUpload.js'

function App() {
  const [selectedFile, setSelectedFile] = useState(null)

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUploadButtonClick = async () => {
    if (selectedFile) {
      const data = await uploadCsv(selectedFile);
      console.log(data); // Display parsed data in console
      // You can update state here to display data in UI
    }
  };

  const fileInputRef = useRef(null);

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  return (
    <>
      <div className="card">
        <h2>Upload CSV File</h2>
        <input type="file" accept=".csv" onChange={handleFileUpload} ref={fileInputRef} style={{ display: 'none' }} />
        <button onClick={handleButtonClick}>Select CSV File</button>
        {selectedFile && <p>Selected File: {selectedFile.name}</p>} {/* Display file name */}
        {selectedFile && <button onClick={handleUploadButtonClick}>Upload</button>} {/* Upload button shown when file is selected */}
      </div>
    </>
  )
}

export default App
