
import './Chatbot.css';
import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";
import Magic from "../img/Magic.png";
import Send from "../img/Send.png";
import Link from "../img/Link.png";
import React, { useState } from "react";
import {getChatbotResponse} from "../service/chatService.js";
const ChatbotPage = () => {
const [input, setInput] = useState("");
const [messages, setMessages] = useState([]);
const handleSend = async () => {
  if (!input.trim()) return; // Do nothing if input is empty
  const userMsg = { text: input, sender: "user" }; // User message
  const typingMsg = { text: "Typing...", sender: "bot" }; // Temporary typing indicator
  setMessages((prev) => [...prev, userMsg, typingMsg]); // Add user message and typing indicator
  setInput(""); // Clear input field
  const reply = await getChatbotResponse(input);
  setMessages((prev) => [
    ...prev.slice(0, -1), // Remove typing indicator
    { text: reply, sender: "bot" }, // Add bot reply
  ]);
};
const handleKeyPress = (e) => {
  if (e.key === "Enter") {
    handleSend();
  }
};
  return (
    <div className="chatbot-container">
      <Sidebar />
      <div className="chatbot-main">
        <Topbar />
        <div className="chatbot-content">
  {messages.length === 0 ? (
    <div className="empty-state">
      <div className="icon">
        <img src={Magic} className="magic-icon" />
      </div>
      <p>Hello, Name</p>
      <p>How can I help you today?</p>
      <button className="upload-warning">
        ! Please upload the file before querying
      </button>
    </div>
  ) : (
    <div className="chat-messages">
      {messages.map((msg, index) => (
        <div
          key={index}
          className={`message ${msg.sender}`} // Add sender class for styling
        >
          {msg.text}
        </div>
      ))}
    </div>
  )}
</div>
        <div className="chatbot-input">
  <div className="input-wrapper">
    <img src={Link} alt="upload" className="left-icon"/>
    <input
  type="text"
  placeholder="Upload and ask..."
  value={input}
  onChange={(e) => setInput(e.target.value)}
  onKeyDown={handleKeyPress}
/>
    <button className="send-btn" onClick={handleSend}>
  <img src={Send} alt="send" className="send-icon" />
</button>
  </div>
</div>
      </div>
    </div>
  );
};

export default ChatbotPage;