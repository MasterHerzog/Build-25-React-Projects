import { useEffect, useState } from "react";
import "./popup.css";

export default function Popup({ id, header, body, footer, onClose }) {
  const [show, setShow] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    // Show the popup with a slight delay to ensure the component is mounted
    setTimeout(() => setShow(true), 10);
  }, []);

  const handleClose = () => {
    setClosing(true);
    // After the animation finishes, call the parent's onClose handler
    setTimeout(() => {
      onClose();
    }, 300); // This duration should match the animation duration in CSS
  };

  const popupClassName = `popup-page ${show ? "show" : ""} ${
    closing ? "hide" : ""
  }`;

  return (
    <div id={id || "Popup"} className={popupClassName}>
      <div className="popup-content">
        <div className="popup-header">
          <h2>{header ? header : "Header"}</h2>
          <span onClick={handleClose} className="close-modal-icon">
            &times;
          </span>
        </div>
        <div className="popup-body">
          {body ? body : <p>This is our popup body</p>}
        </div>
        <div className="popup-footer">
          {footer ? footer : <p>This is our popup footer</p>}
        </div>
      </div>
    </div>
  );
}
