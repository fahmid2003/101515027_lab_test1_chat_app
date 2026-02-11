import React, { useState } from 'react';
import axios from 'axios';

const JoinRoom = ({ onJoin }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    username: '', firstname: '', lastname: '', password: ''
  });
  const [room, setRoom] = useState('devops');
  const [error, setError] = useState('');

  const rooms = ["devops", "cloud computing", "covid19", "sports", "nodeJS"];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (isSignup) {
        // Signup Logic (Requirement #3)
        await axios.post('http://localhost:5000/signup', formData);
        alert("Account created! Please login.");
        setIsSignup(false);
      } else {
        // Login Logic (Requirement #4)
        const res = await axios.post('http://localhost:5000/login', {
          username: formData.username,
          password: formData.password
        });
        
        if (res.data.status === "success") {
          onJoin({ username: res.data.username, room });
        }
      }
    } catch (err) {
      setError(err.response?.data?.error || "An error occurred");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200">
      <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md border-t-8 border-slate-700">
        <h1 className="text-4xl font-bold text-center text-slate-800 mb-6">Chat app</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-red-500 text-sm text-center font-bold">{error}</p>}
          
          <input 
            type="text" placeholder="Username" required
            className="w-full p-3 border rounded bg-blue-50 outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setFormData({...formData, username: e.target.value})}
          />

          {isSignup && (
            <>
              <input 
                type="text" placeholder="First Name" required
                className="w-full p-3 border rounded bg-blue-50 outline-none focus:ring-2 focus:ring-blue-400"
                onChange={(e) => setFormData({...formData, firstname: e.target.value})}
              />
              <input 
                type="text" placeholder="Last Name" required
                className="w-full p-3 border rounded bg-blue-50 outline-none focus:ring-2 focus:ring-blue-400"
                onChange={(e) => setFormData({...formData, lastname: e.target.value})}
              />
            </>
          )}

          <input 
            type="password" placeholder="Password" required
            className="w-full p-3 border rounded bg-blue-50 outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />

          {!isSignup && (
            <select 
              className="w-full p-3 border rounded bg-white outline-none focus:ring-2 focus:ring-blue-400"
              onChange={(e) => setRoom(e.target.value)}
            >
              {rooms.map(r => <option key={r} value={r}>{r.toUpperCase()}</option>)}
            </select>
          )}

          <button 
            type="submit"
            className="w-full py-3 border-2 border-slate-700 rounded-md text-slate-800 font-bold hover:bg-slate-700 hover:text-white transition-all"
          >
            {isSignup ? "Create Account" : "Join Chat Room"}
          </button>
        </form>

        <p className="mt-4 text-center text-gray-600">
          {isSignup ? "Already have an account?" : "New user?"} 
          <button 
            onClick={() => setIsSignup(!isSignup)}
            className="ml-2 text-blue-600 font-bold hover:underline"
          >
            {isSignup ? "Login here" : "Signup here"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default JoinRoom;