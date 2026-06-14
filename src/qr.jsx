import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

function QrGenerator() {
  const [link, setLink] = useState("");
  const [qrValue, setQrValue] = useState("");

  const generateQR = () => {
    if (!link.trim()) return;
    setQrValue(link);
  };

  const shareQR = async () => {
    try {
      const canvas = document.querySelector("canvas");

      if (!canvas) return;

      canvas.toBlob(async (blob) => {
        const file = new File([blob], "qr-code.png", {
          type: "image/png",
        });

        if (navigator.share && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: "QR Code",
            text: "Scan this QR Code",
            files: [file],
          });
        } else {
          alert("Sharing is not supported on this device.");
        }
      });
    } catch (error) {
      console.error("Error sharing QR:", error);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">QR Code Generator</h1>
        <p className="subtitle">Paste your link below</p>

        <input
          className="qr-input"
          type="text"
          placeholder="https://example.com"
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />

        <button className="qr-button" onClick={generateQR}>
          Generate QR
        </button>

        {qrValue && (
          <div className="qr-box">
            <QRCodeCanvas
              id="qr-code"
              value={qrValue}
              size={180}
            />

            <button
              className="share-button"
              onClick={shareQR}
              style={{ marginTop: "15px" }}
            >
              Share QR
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default QrGenerator;