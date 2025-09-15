// This component displays a list of products and a scroll progress indicator.
import { useEffect, useState } from "react";
import "./slider.css";

// Defines the SliderIndicator component, which accepts a URL as a prop.
export default function SliderIndicator({ url }) {
  // State variables to manage component data and UI status.
  const [data, setData] = useState([]); // Stores the fetched product data.
  const [loading, setLoading] = useState(false); // Indicates if data is currently being fetched.
  const [errorMessage, setErrorMessage] = useState(""); // Stores any error message that occurs during the fetch.
  const [scrollPercentage, setScrollPercentage] = useState(0); // Tracks the current scroll progress as a percentage.

  // Asynchronous function to fetch data from the provided URL.
  async function fetchData(apiUrl) {
    setLoading(true); // Set loading to true before fetching.
    try {
      const response = await fetch(apiUrl);
      const data = await response.json(); // Parses the JSON response.

      // Checks if data and products array exist and if the array is not empty.
      if (data && data.products && data.products.length > 0) {
        setData(data.products); // Updates the state with the fetched products.
      } else {
        setErrorMessage("No products found"); // Sets an error message if no products are found.
      }
    } catch (error) {
      // Catches and logs any errors that occur during the fetch.
      console.error("Error fetching data:", error);
      setErrorMessage("Failed to fetch data. Please try again later."); // Sets a user-friendly error message.
    } finally {
      setLoading(false); // Ensures loading is set to false regardless of success or failure.
    }
  }

  // Function to calculate the current scroll percentage.
  function handleScroll() {
    // Calculates the vertical distance scrolled from the top.
    const scrollTop = window.scrollY;
    // Calculates the total scrollable height of the document.
    const docHeight = document.body.scrollHeight - window.innerHeight;
    // Calculates the scroll percentage.
    const scrolled = (scrollTop / docHeight) * 100;
    // Updates the scroll percentage state.
    setScrollPercentage(scrolled);
  }

  // useEffect hook to fetch data when the component mounts or the URL prop changes.
  useEffect(() => {
    fetchData(url);
  }, [url]); // Dependency array ensures the effect runs when the URL changes.

  // useEffect hook to add and remove a scroll event listener.
  useEffect(() => {
    // Adds an event listener for the 'scroll' event.
    window.addEventListener("scroll", handleScroll);
    // Returns a cleanup function to remove the event listener when the component unmounts.
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); // Empty dependency array ensures this effect runs only once on mount.

  // Renders the component's UI.
  return (
    <>
      {/* Container for the page title and scroll indicator bar. */}
      <div className="top-container">
        <h1>Slider Indicator</h1>
        {/* Scroll indicator bar container. */}
        <div className="scroll-indicator">
          {/* The scroll indicator bar itself, with its width dynamically set by the scroll percentage. */}
          <div
            className="scroll-indicator-bar"
            style={{ width: `${scrollPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Main container for the product list. */}
      <div className="slider-indicator-container">
        {/* Conditional rendering based on the state of data, loading, and errors. */}
        {data && data.length > 0 ? (
          // Renders the list of products if data is available.
          <div className="slider-indicator-wrapper">
            {data.map((item) => (
              // Renders each product item with its image and title.
              <div key={item.id} className="slider-indicator-item">
                <img src={item.thumbnail} alt={item.title} />
                <p>{item.title}</p>
              </div>
            ))}
          </div>
        ) : loading ? (
          // Displays a loading message while data is being fetched.
          <p>Loading...</p>
        ) : (
          // Displays an error message or a default message if no data is available.
          <p>{errorMessage || "No data available"}</p>
        )}
      </div>
    </>
  );
}
