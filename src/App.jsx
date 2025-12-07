import React from "react";
import Login from "./components/Login";
import UserContextProvider from "./context/UserContextProvider";
import Profile from "./components/Profile";

function App() {
  return (
    < div className=" h-screen bg-gray-400 flex items-center justify-center">
    <UserContextProvider>
      <Login />
       <div className="flex mb-10">
         <Profile />
       </div>
    </UserContextProvider>
    </div>
  )
}

export default App;
