import React from "react";
import QRCode from "react-qr-code";
import "./styles.css";

export default function QRCodeGenerator() {
  const [qrValue, setQrValue] = React.useState("");
  const [inputValue, setInputValue] = React.useState("");

  function handleGenerateQrCode() {
    setQrValue(inputValue);
    setInputValue("");
  }

  return (
    <div className="qr-code-generator-container">
      <h1>QR Code Generator</h1>
      <div className="qr-code-input-container">
        <input
          type="text"
          name="qr-input"
          placeholder="Enter text or URL"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button
          disabled={!inputValue && inputValue.trim() === ""}
          onClick={handleGenerateQrCode}
        >
          Generate QR Code
        </button>
      </div>
      <div className="qr-code-output-container">
        <QRCode
          id="qr-code"
          value={qrValue}
          size={256}
          bgColor="#FFFFFF"
          fgColor="#000000"
        />
      </div>
    </div>
  );
}
