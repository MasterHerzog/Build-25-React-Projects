// Import the stylesheet for this component
import "./styles.css";

// Define the User component, which receives a 'user' prop
export default function User({ user }) {
  // Destructure the necessary properties from the 'user' object
  const {
    avatar_url, // URL for the user's profile picture
    followers, // Number of followers
    following, // Number of users being followed
    public_repos, // Number of public repositories
    name, // The user's full name
    login, // The user's GitHub username
    created_at, // The date the user joined GitHub
  } = user;

  // Create a new Date object from the 'created_at' string
  const createdDate = new Date(created_at);

  // Return the JSX to render the user profile card
  return (
    // Main container for the user profile
    <div className="github-user">
      {/* Container for the user's avatar */}
      <div>
        {/* Image element with dynamic source and alt text */}
        <img src={avatar_url} className="github-avatar" alt="user" />
      </div>
      {/* Container for the user's name and join date */}
      <div>
        {/* Link to the user's GitHub profile, displaying their name or login */}
        <a href={`https://github.com/${login}`}>{name || login}</a>
        {/* Paragraph displaying the user's join date in a formatted string */}
        <p>
          User joined on{" "}
          {`${createdDate.getDate()} ${createdDate.toLocaleString("en-us", {
            month: "short", // Format the month as a short string (e.g., "Jan")
          })} ${createdDate.getFullYear()}`}
        </p>
      </div>
      {/* Container for displaying the number of public repositories */}
      <div>
        <p>Public Repos: </p>
        <p>{public_repos}</p>
      </div>
      {/* Container for displaying the number of followers */}
      <div>
        <p>Followers: </p>
        <p>{followers}</p>
      </div>
      {/* Container for displaying the number of users being followed */}
      <div>
        <p>Following: </p>
        <p>{following}</p>
      </div>
    </div>
  );
}
