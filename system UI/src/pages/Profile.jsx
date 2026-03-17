import React from "react";

function Profile() {

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const email = user.email || "Not Logged In";

  return (
    <div className="main-content">

      <h2>User Profile</h2>

      <div className="profile-card">

        <h3>User Information</h3>

        <p><strong>Email:</strong> {email}</p>

        <p><strong>Role:</strong> Tourist</p>

      </div>

    </div>
  );
}

export default Profile;