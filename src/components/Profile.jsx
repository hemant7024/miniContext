import React, { useContext } from "react";
import UserContext from "../context/UserContext";

function Profile() {
  const {user} = useContext(UserContext);
  if(user) return <div>Welcome {user.username}</div>
  return <div>please login</div>
}

export default Profile;
