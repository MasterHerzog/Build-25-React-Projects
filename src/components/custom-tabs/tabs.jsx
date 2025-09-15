import { useState } from "react";
import "./tabs.css";

// Defines the Tabs component, which manages and displays tabbed content.
// It accepts 'tabsContent' (an array of tab objects) and an optional 'onChange' callback as props.
export default function Tabs({ tabsContent, onChange }) {
  // `useState` hook to manage the state of the currently active tab.
  // `currentTabIndex` holds the index of the active tab, initialized to 0.
  const [currentTabIndex, setCurrentTabIndex] = useState(0);

  // Function to handle the click event on a tab heading.
  // It updates the `currentTabIndex` state and calls the `onChange` prop if it exists.
  function handleOnClick(index) {
    setCurrentTabIndex(index);
    if (onChange) {
      onChange(index);
    }
  }

  // The component's JSX structure.
  return (
    <div className="tabs-wrapper">
      {/* Container for the tab headings. */}
      <div className="tabs-heading">
        {/* Maps through the `tabsContent` array to render each tab heading. */}
        {tabsContent.map((tabItem, index) => (
          <div
            // Dynamically applies the 'active' class to the currently selected tab.
            className={`tab-item ${currentTabIndex === index ? "active" : ""}`}
            // Sets up the click handler to change the active tab.
            onClick={() => handleOnClick(index)}
            // Uses the tab's label as a unique key for list rendering.
            key={tabItem.label}
          >
            {/* Displays the label for each tab. */}
            <span className="label">{tabItem.label}</span>
          </div>
        ))}
      </div>
      {/* Container for the content of the selected tab. */}
      <div className="tabs-content">
        {/* Renders the content of the currently active tab.
            The expression first checks if the tab at `currentTabIndex` exists
            before trying to access its `content` property, preventing errors. */}
        {tabsContent[currentTabIndex] && tabsContent[currentTabIndex].content}
      </div>
    </div>
  );
}