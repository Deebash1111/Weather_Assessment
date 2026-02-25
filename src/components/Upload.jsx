import { useState } from "react";

function Upload() {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) {
      alert("Select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(
        "http://localhost:5000/api/weather/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      if (response.ok) {
        alert("File Uploaded Successfully!");
      } else {
        alert("Upload Failed!");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="card">
      <h3>Upload Weather CSV</h3>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}

export default Upload;
