import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("https://chat-backend.up.railway.app");

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<string[]>([]);


  useEffect(() => {
    socket.on("chat message", (msg) => {
      setChat((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("chat message");
    };
  }, []);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      socket.emit("chat message", message);
      setMessage("");
    }
  };


  return (
    
    
      <div style= {{padding: "20px"}}>
       <h1>Live Chat</h1>
       <div style={{border: "1px solid black", height: "300px",
        overflowY: "scroll", marginBottom: "10px"
       }}>
        {chat.map((msg, i) =>(
          <div key={i}>{msg}</div>
        ))}
       </div>
       <form onSubmit={sendMessage}>
        <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Írj valamit..."
        />
       </form>
      </div>
      
      
      
  );
}

export default App
