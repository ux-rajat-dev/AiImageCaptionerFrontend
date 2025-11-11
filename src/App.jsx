import React, { useState } from 'react';
import './App.css';

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [caption, setCaption] = useState('');
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const generateCaption = async () => {
    if (!image) {
      alert('Please upload an image first!');
      return;
    }

    setLoading(true);
    setCaption('');

    const formData = new FormData();
    formData.append('image', image);

    try {
      const res = await fetch(
        'https://rajat567-blip-captioning-app.hf.space/caption',
        {
          method: 'POST',
          body: formData,
        }
      );
      const data = await res.json();
      setCaption(data.caption || 'No caption generated.');
    } catch (err) {
      9;
      setCaption('Error generating caption.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1>AI Image Captioner</h1>

      <div className="upload-box">
        <label htmlFor="file-upload" className="custom-upload-btn">
          📁 Upload Image
        </label>
        <input
          id="file-upload"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          style={{ display: 'none' }}
        />
        {preview && <img src={preview} alt="preview" className="preview-img" />}
      </div>

      <button onClick={generateCaption} disabled={loading}>
        {loading ? 'Generating...' : 'Generate Caption'}
      </button>

      {caption && (
        <div className="result">
          <h3>Caption:</h3>
          <p>{caption}</p>
        </div>
      )}
    </div>
  );
}

export default App;
