import React, { useState, useEffect } from 'react'
import io from "socket.io-client";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const socket = io(`${import.meta.env.VITE_BACKEND_URL}`);

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  useEffect(() => {
    socket.on("receiveMessage", (msg) => {
      setChat((prev) => [...prev, msg]);
    });
  }, []);

  const sendMessage = () => {
    socket.emit("sendMessage", message);
    setMessage("");
  };

  return (
    <>
      <div style={{ padding: "20px" }}>
        <h2>Chat App</h2>
        <div style={{ border: "1px solid gray", height: "300px", overflowY: "scroll" }}>
          {chat.map((msg, i) => (
            <p key={i}>{msg}</p>
          ))}
        </div>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </>
  )
}

export default App
