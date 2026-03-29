import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

function QrGenerator() {
  const [link, setLink] = useState("");
  const [qrValue, setQrValue] = useState("");

  const generateQR = () => {
    if (!link.trim()) return;
    setQrValue(link);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>QR Code Generator</h1>
        <p style={styles.subtitle}>Paste your link below</p>

        <input
          type="text"
          placeholder="https://example.com"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          style={styles.input}
        />

        <button onClick={generateQR} style={styles.button}>
          Generate QR
        </button>

        {qrValue && (
          <div style={styles.qrBox}>
            <QRCodeCanvas value={qrValue} size={180} />
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
    width: "350px",
  },
  title: {
    marginBottom: "5px",
  },
  subtitle: {
    color: "#666",
    fontSize: "14px",
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    marginBottom: "15px",
    outline: "none",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    background: "#667eea",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  },
  qrBox: {
    marginTop: "20px",
    padding: "15px",
    borderRadius: "10px",
    background: "#f4f4f4",
  },
};

export default QrGenerator;