// Import data (questions & answers for the accordion)
import data from "./data";
import { useState } from "react";
import "./styles.css";

export default function Accordian() {
  // State for single-selection mode (stores the selected item's id)
  const [selected, setSelected] = useState(null);

  // State to toggle between single-selection and multi-selection modes
  const [multiSelect, setMultiSelect] = useState(false);

  // State for multi-selection mode (stores multiple selected item ids)
  const [selectedItems, setSelectedItems] = useState([]);

  // Handle single-selection logic
  function handleSingleSelection(getCurrentID) {
    // If the clicked item is already selected → unselect it
    // Otherwise, set it as the selected item
    setSelected(getCurrentID === selected ? null : getCurrentID);

    console.log("Single Selection:", getCurrentID);
  }

  // Handle multi-selection logic
  function handleMultiSelection(getCurrentID) {
    // Copy the current selected items array
    let copySelectedItems = [...selectedItems];

    // Check if the item is already selected
    const index = copySelectedItems.indexOf(getCurrentID);

    if (index > -1) {
      // If item exists → remove it (deselect)
      copySelectedItems.splice(index, 1);
    } else {
      // If item does not exist → add it (select)
      copySelectedItems.push(getCurrentID);
    }

    console.log("Multi Selection:", copySelectedItems);

    // Update state with new selected items
    setSelectedItems(copySelectedItems);
  }

  return (
    <div className="wrapper">
      {/* Toggle button to switch between single and multi selection */}
      <button
        onClick={() => {
          // Flip multiSelect mode
          setMultiSelect(!multiSelect);

          // Reset selections whenever the mode is switched
          setSelected(null);
          setSelectedItems([]);
        }}
        className="btn"
      >
        {multiSelect ? "Disable Multi Selection" : "Enable Multi Selection"}
      </button>

      <div className="accordian">
        {/* If data exists, render the accordion items */}
        {data && data.length > 0 ? (
          data.map((dataItem) => (
            <div className="item" key={dataItem.id}>
              {/* Title section (clickable) */}
              <div
                onClick={
                  () =>
                    multiSelect
                      ? handleMultiSelection(dataItem.id) // Multi-select mode
                      : handleSingleSelection(dataItem.id) // Single-select mode
                }
                className="title"
              >
                <h3>{dataItem.question}</h3>
                <span>+</span>
              </div>

              {/* Content only shows if the item is selected */}
              {selected === dataItem.id ||
              selectedItems.indexOf(dataItem.id) !== -1 ? (
                <div className="content">{dataItem.answer}</div>
              ) : null}
            </div>
          ))
        ) : (
          // Fallback if data is empty
          <div>No data found</div>
        )}
      </div>
    </div>
  );
}
