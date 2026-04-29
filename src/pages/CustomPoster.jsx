import React, { useState } from 'react';
import { Upload } from 'lucide-react';
import { CLOUDINARY_CONFIG } from '../config';
import { getAdminContact } from '../store';

export default function CustomPoster() {
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [size, setSize] = useState('A4');
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const uploadToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", CLOUDINARY_CONFIG.uploadPreset);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/image/upload`,
      { method: "POST", body: formData }
    );

    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message || "Cloudinary API Error");
    if (!data.secure_url) throw new Error("Upload failed: No secure_url in response");
    return data.secure_url;
  };

  const handleBuy = async (platform) => {
    if (!imageFile) {
      alert("Please upload an image first.");
      return;
    }

    setUploading(true);
    try {
      const imageUrl = await uploadToCloudinary(imageFile);
      const contact = getAdminContact();
      
      const message = `Hello, I want to order:\n\nProduct: Custom Poster\nSize: ${size}\nImage: ${imageUrl}`;
      
      if (platform === 'whatsapp') {
        window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
      } else {
        window.open(`https://instagram.com/${contact.instagram}`, '_blank');
      }

    } catch (err) {
      console.error(err);
      alert(`Failed to process custom poster: ${err.message}\n\nPlease check your cloudName and uploadPreset in src/config.js`);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <h2 className="section-title">Create Custom Poster</h2>

      <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
        
        {/* Preview Area */}
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '12px', padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '400px', backgroundColor: 'var(--hover-bg)' }}>
          {preview ? (
            <img src={preview} alt="Custom Preview" style={{ maxWidth: '100%', maxHeight: '400px', objectFit: 'contain', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
          ) : (
            <div style={{ textAlign: 'center', color: '#666' }}>
              <Upload size={48} style={{ margin: '0 auto 1rem' }} />
              <p>Your Poster Preview</p>
            </div>
          )}
        </div>

        {/* Controls */}
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '12px', padding: '2rem' }}>
          <h3 className="mb-4">Poster Details</h3>
          
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Select Size</label>
          <select className="input-field mb-4" value={size} onChange={e => setSize(e.target.value)}>
            <option value="A3">A3 Size</option>
            <option value="A4">A4 Size</option>
            <option value="ATM">ATM Card Size</option>
          </select>

          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Upload Image</label>
          <input type="file" accept="image/*" onChange={handleFileChange} className="input-field mb-8" />

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              className="capsule-btn" 
              style={{ flex: 1 }} 
              onClick={() => handleBuy('whatsapp')}
              disabled={uploading || !imageFile}
            >
              {uploading ? 'Processing...' : 'Buy via WhatsApp'}
            </button>
            <button 
              className="capsule-btn outline" 
              style={{ flex: 1 }} 
              onClick={() => handleBuy('instagram')}
              disabled={uploading || !imageFile}
            >
              Buy via Instagram
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
