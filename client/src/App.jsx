import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import JoinRoom from './components/JoinRoom';
import ChatWindow from './components/ChatWindow';

// Connect to the backend chat server
const socket = io.connect("http://localhost:5000");

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState({ username: "", room: "" });

  // Check for existing user session on load (Requirement #4 & #10)
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      // Note: In a full app, you might auto-join their last room, 
      // but for this lab, we let them pick a room first.
      console.log("Session found for:", savedUser);
    }
  }, []);

  const handleJoinChat = (data) => {
    if (data.username && data.room) {
      setUserData(data);
      setIsLoggedIn(true);
      
      // Store user session in localStorage (Requirement #4)
      localStorage.setItem("user", data.username);
      
      // Join the specific socket room (Requirement #5)
      socket.emit("join_room", { username: data.username, room: data.room });
    } else {
      alert("Please enter a username and select a room");
    }
  };

  const handleLogout = () => {
    // Leave room and clear session (Requirement #6 & #10)
    setIsLoggedIn(false);
    localStorage.removeItem("user");
    // Optionally refresh the page to reset the socket connection
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased">
      {/* Conditional Rendering: 
          If not logged in, show Signup/Join page.
          If logged in, show the Room-based Chat.
      */}
      {!isLoggedIn ? (
        <JoinRoom onJoin={handleJoinChat} />
      ) : (
        <div className="container mx-auto px-4 py-8">
          <ChatWindow 
            socket={socket} 
            username={userData.username} 
            room={userData.room} 
            onLeave={handleLogout} 
          />
        </div>
      )}
    </div>
  );
}

export default App;