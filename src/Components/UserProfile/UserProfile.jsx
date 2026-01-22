 import profilePic from "./../../images/image-jeremy.png"
 import "./UserProfile.css"
 function UserProfile() {
  return (
    <div className="profile-card">

      <div className="user-info">
        <img src={profilePic} alt="Jeremy Robson" />
       </div>
        <div className="profile-header">
          <p>Report for</p>
          <h2>Jeremy Robson</h2>
        </div>
     
    </div>
  );
}

export default UserProfile;