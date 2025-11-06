import React, { useState, useEffect } from 'react';
import axios from "axios";
import API from '../api';

export default function Home() {
  const [originalUrl, setOriginalUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [result, setResult] = useState(null);
  const [urls, setUrls] = useState([]);

  const fetchUrls = async () => {
    try {
      const res = await API.get('/api/urls');
      setUrls(res.data);
    } catch (err) {
      console.error(err);
    }
  };

    const deleteUrl = async (id) => {
    if (window.confirm("Are you sure you want to delete this URL?")) {
      try {
        await axios.delete(`http://localhost:5000/api/url/${id}`);
        setUrls(urls.filter((url) => url.id !== id)); // remove from UI
      } catch (err) {
        console.error(err);
        alert("Failed to delete URL!");
      }
    }
  };

  useEffect(() => { fetchUrls(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/api/shorten', { originalUrl, customCode });
      setResult(res.data);
      setOriginalUrl('');
      setCustomCode('');
      fetchUrls();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <div>
          <input value={originalUrl} onChange={e => setOriginalUrl(e.target.value)} placeholder="https://example.com" style={{ width: '60%' }} />
        </div>
        {/* <div style={{ marginTop: 8 }}>
          <input value={customCode} onChange={e => setCustomCode(e.target.value)} placeholder="custom alias (optional)" style={{ width: '30%' }} />
        </div> */}
        <div style={{ marginTop: 8 }}>
          <button type="submit">Create Short URL</button>
        </div>
      </form>

      {result && (
        <div style={{ marginBottom: 20 }}>
          <strong>Short URL:</strong> <a href={result.shortUrl} target="_blank" rel="noreferrer">{result.shortUrl}</a>
        </div>
      )}

      <h3>Recent URLs</h3>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Short</th>
            <th>Original</th>
            <th>Clicks</th>
            <th>Created</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {urls.map(u => (
            <tr key={u.id}>
              <td><a href={`${process.env.REACT_APP_BASE || 'http://localhost:3000'}/${u.shortCode}`} target="_blank" rel="noreferrer">{u.shortCode}</a></td>
              <td><a href={u.originalUrl} target="_blank" rel="noreferrer">{u.originalUrl}</a></td>
              <td>{u.clicks}</td>
              <td>{new Date(u.createdAt).toLocaleString()}</td>
              <td><button
                  onClick={() => deleteUrl(u.id)}
                  style={{
                    background: "red",
                    color: "white",
                    border: "none",
                    padding: "5px 10px",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}