import React, { useState, useEffect, useRef } from 'react';

const ChatWindow = ({ socket, username, room, onLeave }) => {
  const [message, setMessage] = useState('');
  const [chatLog, setChatLog] = useState([]);
  const [typing, setTyping] = useState('');
  const chatEndRef = useRef(null);

  // Scroll to bottom whenever messages change
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    // 1. Load historical messages from DB
    socket.on("load_history", (history) => {
      setChatLog(history);
    });

    // 2. Listen for new messages
    socket.on("receive_message", (data) => {
      setChatLog((list) => [...list, data]);
    });

    // 3. Listen for typing indicator
    socket.on("display_typing", (data) => {
      setTyping(`${data.username} is typing...`);
      setTimeout(() => setTyping(""), 3000);
    });

    return () => {
      socket.off("load_history");
      socket.off("receive_message");
      socket.off("display_typing");
    };
  }, [socket]);

  useEffect(scrollToBottom, [chatLog]);

  const sendMessage = () => {
    if (message.trim() !== "") {
      const msgData = {
        from_user: username,
        room: room,
        message: message,
        date_sent: new Date().toLocaleTimeString()
      };
      socket.emit("send_message", msgData);
      setMessage("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') sendMessage();
    socket.emit("typing", { username, room });
  };

  const handleLeave = () => {
    socket.emit("leave_room", { username, room });
    onLeave(); // Returns to JoinRoom screen
  };

  return (
    <div className="flex flex-col h-[90vh] max-w-5xl mx-auto border-4 border-slate-700 rounded-xl overflow-hidden shadow-2xl mt-5">
      {/* Header */}
      <div className="bg-slate-700 p-4 flex justify-between items-center text-white">
        <h2 className="text-3xl font-bold">Chat app</h2>
        <button 
          onClick={handleLeave}
          className="bg-transparent border border-white px-4 py-1 rounded hover:bg-white hover:text-slate-700 transition font-semibold"
        >
          Leave Room
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-1/4 bg-slate-500 p-6 text-white border-r border-slate-600">
          <p className="font-bold text-lg mb-2">Room name: <span className="font-medium text-blue-100">{room}</span></p>
          <p className="font-bold text-lg mb-4 underline">Members:</p>
          <ul className="space-y-2 font-medium">
            <li className="flex items-center">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
              {username} (You)
            </li>
          </ul>
        </div>

        {/* Chat Area */}
        <div className="flex-1 bg-white flex flex-col p-6 overflow-y-auto space-y-4">
          {chatLog.map((msg, idx) => (
            <div key={idx} className={`p-3 rounded-lg max-w-[80%] ${msg.from_user === username ? 'bg-blue-50 self-end ml-auto border border-blue-200' : 'bg-gray-100'}`}>
              <div className="flex justify-between items-baseline mb-1 gap-4">
                <span className="text-xs font-bold text-gray-600">{msg.from_user}</span>
                <span className="text-[10px] text-gray-400">{msg.date_sent}</span>
              </div>
              <p className="text-slate-800 font-medium">{msg.message}</p>
            </div>
          ))}
          {typing && <p className="italic text-gray-400 text-sm animate-pulse">{typing}</p>}
          <div ref={chatEndRef} />
        </div>
      </div>

      {/* Input Bar */}
      <div className="bg-slate-700 p-4 flex gap-3">
        <input 
          type="text"
          value={message}
          className="flex-1 p-3 rounded-md outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Type your message here..."
          onKeyDown={handleKeyPress}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button 
          onClick={sendMessage}
          className="bg-blue-600 text-white px-8 py-2 rounded-md font-bold hover:bg-blue-500 transition shadow-md"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;