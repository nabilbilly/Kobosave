import React, { useState, useRef, useEffect } from 'react';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'agent', text: 'Hi! Welcome to KoboSave. How can we help you today?' },
  ]);
  const [inputValue, setInputValue] = useState('');
  const msgsRef = useRef(null);

  const chatReplies = [
    'Thanks for reaching out! A support agent will respond shortly.',
    'Great question — let me connect you with the right team.',
    'We are reviewing your query now. Please give us 2 minutes.',
    'Got it! Our team will follow up on this right away.',
  ];
  const [replyIdx, setReplyIdx] = useState(0);

  const toggleChat = () => setIsOpen(!isOpen);

  const sendChat = () => {
    const val = inputValue.trim();
    if (!val) return;

    setMessages((prev) => [...prev, { type: 'user', text: val }]);
    setInputValue('');

    setTimeout(() => {
      setMessages((prev) => [...prev, { type: 'agent', text: chatReplies[replyIdx % chatReplies.length] }]);
      setReplyIdx((prev) => prev + 1);
    }, 900);
  };

  useEffect(() => {
    if (msgsRef.current) {
      msgsRef.current.scrollTop = msgsRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="chat-widget">
      <div className={`chat-panel ${isOpen ? 'open' : ''}`}>
        <div className="chat-header">
          <div className="chat-status"></div>
          <div className="chat-header-info">
            <h5>KoboSave support</h5>
            <p>We reply in under 2 minutes</p>
          </div>
        </div>
        <div className="chat-msgs" ref={msgsRef}>
          {messages.map((msg, idx) => (
            <div key={idx} className={`chat-msg-${msg.type}`}>
              {msg.text}
            </div>
          ))}
        </div>
        <div className="chat-footer">
          <input
            type="text"
            placeholder="Type your message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendChat()}
          />
          <button className="chat-send-btn" onClick={sendChat}>
            Send
          </button>
        </div>
      </div>
      <button className="chat-trigger" onClick={toggleChat}>
        <svg viewBox="0 0 24 24">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        </svg>
      </button>
    </div>
  );
};

export default ChatWidget;
