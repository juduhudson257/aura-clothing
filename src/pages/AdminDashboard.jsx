import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CLOUDINARY_CONFIG } from '../config';
import { saveProduct, getUserInfo, getAdminContact, saveAdminContact } from '../store';
import { Upload } from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState('');

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Abstract');
  const [priceA3, setPriceA3] = useState('');
  const [priceA4, setPriceA4] = useState('');
  const [priceATM, setPriceATM] = useState('');
  const [offer, setOffer] = useState('');

  const [contact, setContact] = useState({ whatsapp: '', instagram: '' });

  useEffect(() => {
    const user = getUserInfo();
    if (!user || user.role !== 'admin') {
      navigate('/login');
    }
    const savedContact = getAdminContact();
    if (savedContact) setContact(savedContact);
  }, [navigate]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 50 * 1024 * 1024) {
        alert("File size exceeds 50MB limit");
        return;
      }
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
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error?.message || "Cloudinary API Error");
    }

    if (!data.secure_url) {
      throw new Error("Upload failed: No secure_url in response");
    }

    return data.secure_url;
  };

  const handleUploadProduct = async (e) => {
    e.preventDefault();
    if (!imageFile || !name || !priceA3 || !priceA4 || !priceATM) {
      alert("Please fill all required fields and upload an image.");
      return;
    }

    setUploading(true);
    try {
      const imageUrl = await uploadToCloudinary(imageFile);

      const product = {
        name,
        category,
        prices: {
          A3: priceA3,
          A4: priceA4,
          ATM: priceATM
        },
        offer,
        image: imageUrl
      };

      saveProduct(product);
      alert("Product uploaded successfully");

      // Reset form
      setName('');
      setImageFile(null);
      setPreview('');
      setPriceA3('');
      setPriceA4('');
      setPriceATM('');
      setOffer('');

    } catch (err) {
      console.error(err);
      alert(`Upload failed: ${err.message}\n\nPlease check your cloudName and uploadPreset in src/config.js`);
    } finally {
      setUploading(false);
    }
  };

  const handleContactSave = () => {
    saveAdminContact(contact);
    alert('Contact info updated!');
  };

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <h2 className="section-title">Admin Dashboard</h2>

      <div style={{ display: 'grid', gap: '4rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>

        {/* Contact Setup */}
        <div style={{ border: '1px solid var(--border-color)', padding: '2rem', borderRadius: '12px' }}>
          <h3>Contact Setup</h3>
          <div className="mt-4">
            <input
              type="text"
              placeholder="WhatsApp Number"
              className="input-field"
              value={contact.whatsapp}
              onChange={e => setContact({ ...contact, whatsapp: e.target.value })}
            />
            <input
              type="text"
              placeholder="Instagram ID"
              className="input-field"
              value={contact.instagram}
              onChange={e => setContact({ ...contact, instagram: e.target.value })}
            />
            <button onClick={handleContactSave} className="capsule-btn" style={{ width: '100%' }}>Save Contacts</button>
          </div>
        </div>

        {/* Product Upload System */}
        <div style={{ border: '1px solid var(--border-color)', padding: '2rem', borderRadius: '12px' }}>
          <h3>Product Upload System</h3>
          <form onSubmit={handleUploadProduct} className="mt-4" style={{ display: 'flex', flexDirection: 'column' }}>

            <div style={{ border: '2px dashed var(--border-color)', padding: '2rem', borderRadius: '12px', textAlign: 'center', marginBottom: '1rem' }}>
              {preview ? (
                <img src={preview} alt="Preview" style={{ maxHeight: '200px', objectFit: 'contain' }} />
              ) : (
                <Upload size={40} style={{ margin: '0 auto', color: 'var(--border-color)' }} />
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ marginTop: '1rem', width: '100%' }}
              />
            </div>

            <input type="text" placeholder="Product Name" className="input-field" value={name} onChange={e => setName(e.target.value)} required />

            <select className="input-field" value={category} onChange={e => setCategory(e.target.value)}>
              <option value="Abstract">Abstract</option>
              <option value="Anime">Anime</option>
              <option value="Minimal">Minimal</option>
              <option value="Movies">Movies</option>
              <option value="Quotes">Quotes</option>
            </select>

            <h4 style={{ margin: '1rem 0 0.5rem' }}>Size-based Pricing (₹)</h4>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <input type="number" placeholder="A3 Price" className="input-field" value={priceA3} onChange={e => setPriceA3(e.target.value)} required />
              <input type="number" placeholder="A4 Price" className="input-field" value={priceA4} onChange={e => setPriceA4(e.target.value)} required />
              <input type="number" placeholder="ATM Price" className="input-field" value={priceATM} onChange={e => setPriceATM(e.target.value)} required />
            </div>

            <input type="text" placeholder="Offers (Optional, e.g. 20% OFF)" className="input-field" value={offer} onChange={e => setOffer(e.target.value)} />

            <button type="submit" disabled={uploading || !imageFile} className="capsule-btn mt-4">
              {uploading ? 'Uploading...' : 'Upload Product'}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
