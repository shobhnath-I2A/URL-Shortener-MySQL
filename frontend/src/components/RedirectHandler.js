import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const RedirectHandler = () => {
  const { code } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOriginalUrl = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/${code}`);
        if (res.data.originalUrl) {
          window.location.href = res.data.originalUrl;
        } else {
          setError("URL not found!");
        }
      } catch (err) {
        setError("Invalid short URL or server error!");
      } finally {
        setLoading(false);
      }
    };

    fetchOriginalUrl();
  }, [code]);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      {loading ? <p>Redirecting...</p> : <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default RedirectHandler;
