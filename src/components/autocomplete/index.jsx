// The entry point of the application, rendering the Autocomplete component.
import { useState, useEffect } from "react";
// Import the Suggestions component to display the filtered list.
import Suggestions from "./suggestions";
// Import the CSS file for styling the component.
import "./styles.css";

// The main component for the autocomplete functionality.
export default function Autocomplete() {
  // State for managing the loading status while fetching data.
  const [loading, setLoading] = useState(false);
  // State to hold the full list of users fetched from the API.
  const [users, setUsers] = useState([]);
  // State for storing any potential error messages during the fetch.
  const [errorMsg, setErrorMsg] = useState(null);
  // State to manage the value of the search input field.
  const [serachParam, setSearchParam] = useState("");
  // State to control the visibility of the dropdown list of suggestions.
  const [showDropdown, setShowDropdown] = useState(false);
  // State to store the users that match the current search query.
  const [filteredUsers, setFilteredUsers] = useState([]);

  // Handles changes in the search input field.
  function handleChange(event) {
    // Get the value of the input and convert it to lowercase for case-insensitive search.
    const query = event.target.value.toLowerCase();
    // Update the search parameter state.
    setSearchParam(query);
    // Only show suggestions if the query has more than one character.
    if (query.length > 1) {
      // Filter the user list based on whether the user's name includes the query.
      const filteredData =
        users && users.length
          ? users.filter((item) => item.toLowerCase().indexOf(query) > -1)
          : [];
      // Update the state with the filtered data.
      setFilteredUsers(filteredData);
      // Show the dropdown.
      setShowDropdown(true);
    } else {
      // Hide the dropdown if the query is too short.
      setShowDropdown(false);
    }
  }

  // Handles the click event on a suggestion item.
  function handleClick(event) {
    // Hide the dropdown after a selection is made.
    setShowDropdown(false);
    // Set the input field's value to the text of the clicked item.
    setSearchParam(event.target.innerText);
    // Clear the filtered users list.
    setFilteredUsers([]);
  }

  // Asynchronously fetches user data from the dummyjson API.
  async function fetchUsers() {
    try {
      // Set loading to true to show a loading message.
      setLoading(true);
      // Fetch the data from the API endpoint.
      const response = await fetch("https://dummyjson.com/users");
      // Parse the JSON response.
      const data = await response.json();

      // Check if the data is valid and contains users.
      if (data && data.users && data.users.length) {
        // Map over the user data to get an array of first names.
        setUsers(data.users.map((userItem) => userItem.firstName));
        // Set loading to false as the data has been fetched.
        setLoading(false);
        // Clear any previous error messages.
        setErrorMsg(null);
      }
    } catch (error) {
      // Log the error to the console.
      console.log(error);
      // Store the error message in the state.
      setErrorMsg(error);
      // Set loading to false since the fetch failed.
      setLoading(false);
    }
  }

  // Use the useEffect hook to call fetchUsers once when the component mounts.
  useEffect(() => {
    fetchUsers();
  }, []); // The empty dependency array ensures this effect runs only once.

  // Log the full and filtered user lists to the console for debugging purposes.
  console.log(users, filteredUsers);

  // The component's JSX structure.
  return (
    <div className="autocomplete-container">
      {/* Conditionally render a loading message or the input field. */}
      {loading ? (
        <h1>Loading Data, Please Wait</h1>
      ) : (
        <input
          type="text"
          value={serachParam}
          name="search-users"
          placeholder="Search Users..."
          onChange={handleChange}
        />
      )}
      {/* Conditionally render the Suggestions component if showDropdown is true. */}
      {showDropdown && (
        <Suggestions handleClick={handleClick} data={filteredUsers} />
      )}
    </div>
  );
}