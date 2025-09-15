import { useState } from "react";
import Popup from "./popup";
import "./popup.css";

export default function PopupTest() {
  const [showPopup, setShowPopup] = useState(false);

  function handlePopup() {
    setShowPopup(!showPopup);
  }

  function onClose() {
    setShowPopup(false);
  }

  return (
    <div>
      <button onClick={handlePopup}>Popup Button</button>
      {showPopup && (
        <Popup onClose={onClose} body={<div>Customized body</div>} />
      )}
    </div>
  );
}
