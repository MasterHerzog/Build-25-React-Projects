import { useState } from "react";
import { useEffect } from "react";

// Import icons for the navigation arrows from a third-party library
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";
// Import the component's specific styles
import "./styles.css";

// Define the ImageSlider component, which accepts url, limit, and page as props
export default function ImageSlider({ url, limit = 5, page = 1 }) {
  // useState hook to store the array of images
  const [images, setImages] = useState([]);
  // useState hook to track the index of the currently displayed image
  const [currentSlide, setCurrentSlide] = useState(0);
  // useState hook for storing any error messages from the API call
  const [errorMsg, setErrorMsg] = useState(null);
  // useState hook to manage the loading state of the component
  const [loading, setLoading] = useState(false);

  // Function to handle moving to the previous slide
  function handlePrevious() {
    // If the current slide is the first one, loop back to the last image; otherwise, decrement the index
    const index = currentSlide > 0 ? currentSlide - 1 : images.length - 1;
    setCurrentSlide(index);
  }
  // Function to handle moving to the next slide
  function handleNext() {
    // If the current slide is the last one, loop back to the first image; otherwise, increment the index
    const index = currentSlide < images.length - 1 ? currentSlide + 1 : 0;
    setCurrentSlide(index);
  }

  // Asynchronous function to fetch images from the specified URL
  async function fetchImages(getUrl) {
    try {
      // Set loading to true while fetching data
      setLoading(true);
      // Fetch data from the URL with specified page and limit parameters
      const response = await fetch(`${getUrl}?page=${page}&limit=${limit}`);
      // Parse the JSON response
      const data = await response.json();

      if (data) {
        // Update the images state with the fetched data
        setImages(data);
        // Set loading to false once data is successfully fetched
        setLoading(false);
      }
    } catch (error) {
      // Catch and store any errors that occur during the fetch operation
      setErrorMsg(error.message);
      // Set loading to false in case of an error
      setLoading(false);
    }
  }

  // useEffect hook to call the fetchImages function when the component mounts or the url prop changes
  useEffect(() => {
    // Only fetch data if the url is not empty
    if (url !== "") {
      fetchImages(url);
    }
  }, [url]); // The dependency array ensures this effect runs only when the 'url' prop changes

  // Log the images array to the console for debugging
  console.log(images);

  // Conditional rendering: show a loading message while data is being fetched
  if (loading) {
    return <div>Loading...</div>;
  }

  // Conditional rendering: show an error message if there's an error
  if (errorMsg !== null) {
    return <div> Error Ocurred: {errorMsg}</div>;
  }

  // The main component render
  return (
    // Main container for the image slider
    <div className="container">
      {/* Left arrow icon to navigate to the previous slide */}
      <BsArrowLeftCircleFill
        onClick={handlePrevious}
        className="arrow arrow-left"
      />
      {/* Conditional rendering for the image display */}
      {images && images.length > 0 ? (
        // Map through the images array to render each image
        images.map((imageItem) => (
          // The image element
          <img
            key={imageItem.id} // Unique key for each image item
            src={imageItem.download_url} // Source URL for the image
            alt={imageItem.author || "slider image"} // Alt text for accessibility, with a fallback
            // Dynamically apply CSS classes based on whether the image is the current slide
            className={`slider-image ${
              images.indexOf(imageItem) === currentSlide
                ? "active-image"
                : "inactive-image"
            }`}
            // Sets the current slide to the clicked image's index.
            onClick={() => setCurrentSlide(images.indexOf(imageItem))}
          />
        ))
      ) : (
        // Display this message if no images are found
        <div>No images found</div>
      )}
      {/* Right arrow icon to navigate to the next slide */}
      <BsArrowRightCircleFill
        onClick={handleNext}
        className="arrow arrow-right"
      />
      {/* Container for the circular slide indicators */}
      <span className="circle-indicators">
        {images && images.length
          ? images.map((_, index) => (
              // Button for each image that acts as a navigation indicator
              <button
                key={index}
                // Dynamically apply CSS classes to the button to show which slide is active
                className={`current-indicator ${
                  index === currentSlide
                    ? "active-indicator"
                    : "inactive-indicator"
                }`}
                // Set the current slide to the index of the clicked button
                onClick={() => setCurrentSlide(index)}
              ></button>
            ))
          : null}
      </span>
    </div>
  );
}