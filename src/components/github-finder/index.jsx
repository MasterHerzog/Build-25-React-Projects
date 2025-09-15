// Import necessary hooks from React and the User component
import { useEffect, useState } from "react";
import User from "./user";
import "./styles.css";

// Define the main component for the GitHub profile finder
export default function GithubFinder() {
  // State to store the username entered by the user
  const [username, setUsername] = useState("MasterHerzog");
  // State to store the fetched user data
  const [userData, setUserData] = useState(null);
  // State to manage the loading status
  const [loading, setLoading] = useState(false);

  // Async function to fetch data from the GitHub API
  async function fetchGithubData() {
    // Set loading to true while fetching data
    setLoading(true);
    try {
      // Make a GET request to the GitHub API for the specified username
      const response = await fetch(`https://api.github.com/users/${username}`);
      // Parse the JSON response
      const data = await response.json();

      // Check if data was successfully received
      if (data) {
        // Update the userData state with the fetched data
        setUserData(data);
        // Set loading to false once data is received
        setLoading(false);
        // Clear the username input field
        setUsername("");
      }
    } catch (error) {
      // Log any errors that occur during the fetch operation
      console.log(error);
      // Clear the username input field and set loading to false on error
      setUsername("");
      setLoading(false);
    }
  }

  // Handle the search button click event
  function handleSubmit() {
    // Set loading to true and trigger the data fetch
    setLoading(true);
    fetchGithubData();
  }

  // Use useEffect to fetch data when the component first mounts
  useEffect(() => {
    fetchGithubData();
  }, []); // The empty dependency array ensures this effect runs only once

  // Conditional rendering to show a loading message
  if (loading) {
    return <h1>Loading Data, Please Wait.</h1>;
  }

  // Render the main application UI
  return (
    <div className="github-finder-container">
      <div className="github-finder-input">
        {/* Input field for the GitHub username */}
        <input
          name="search-by-username"
          type="text"
          placeholder="Search Github Username..."
          value={username}
          // Update the username state on every change
          onChange={(event) => setUsername(event.target.value)}
        />
        {/* Search button, disabled if the username input is empty */}
        <button disabled={!username} onClick={handleSubmit}>
          Search
        </button>
      </div>
      {/* Conditionally render the User component if userData is not null */}
      {userData !== null ? <User user={userData} /> : null}
    </div>
  );
}
