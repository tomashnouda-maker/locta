import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ref, onValue, push, set } from "firebase/database";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { FaPaperPlane, FaUser, FaComments } from "react-icons/fa";
import "./Chat.css";

export default function Chat() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [conversations, setConversations] = useState([]);
  const [selectedConv, setSelectedConv] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!currentUser) {
      navigate("/login");
      return;
    }

    const convRef = ref(db, `conversations/${currentUser.uid}`);
    const unsubscribe = onValue(convRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const convList = Object.entries(data).map(([id, conv]) => ({
          id,
          ...conv,
        }));
        setConversations(convList);
      }
    });
    return () => unsubscribe();
  }, [currentUser, navigate]);

  useEffect(() => {
    if (!selectedConv) return;

    const msgsRef = ref(db, `messages/${selectedConv.id}`);
    const unsubscribe = onValue(msgsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const msgList = Object.entries(data)
          .map(([id, msg]) => ({ id, ...msg }))
          .sort((a, b) => a.timestamp - b.timestamp);
        setMessages(msgList);
      } else {
        setMessages([]);
      }
    });
    return () => unsubscribe();
  }, [selectedConv]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConv) return;

    const msgRef = push(ref(db, `messages/${selectedConv.id}`));
    await set(msgRef, {
      text: newMessage.trim(),
      senderId: currentUser.uid,
      senderName: currentUser.displayName || "",
      timestamp: Date.now(),
    });
    setNewMessage("");
  };

  if (!currentUser) return null;

  return (
    <div className="page-wrapper chat-page">
      <div className="container">
        <div className="chat-layout">
          {/* Conversations List */}
          <div className="conversations-panel">
            <h2>المحادثات</h2>
            {conversations.length > 0 ? (
              <div className="conversations-list">
                {conversations.map((conv) => (
                  <button
                    key={conv.id}
                    className={`conversation-item ${selectedConv?.id === conv.id ? "active" : ""}`}
                    onClick={() => setSelectedConv(conv)}
                  >
                    <div className="conv-avatar">
                      <FaUser />
                    </div>
                    <div className="conv-info">
                      <h4>{conv.otherUserName || "مستخدم"}</h4>
                      <p>{conv.lastMessage || "ابدأ المحادثة"}</p>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="no-conversations">
                <FaComments />
                <p>لا توجد محادثات</p>
              </div>
            )}
          </div>

          {/* Messages Panel */}
          <div className="messages-panel">
            {selectedConv ? (
              <>
                <div className="messages-header">
                  <h3>{selectedConv.otherUserName || "مستخدم"}</h3>
                </div>
                <div className="messages-list">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`message ${msg.senderId === currentUser.uid ? "sent" : "received"}`}
                    >
                      <p>{msg.text}</p>
                      <span className="msg-time">
                        {new Date(msg.timestamp).toLocaleTimeString("ar-EG", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
                <form className="message-input-form" onSubmit={sendMessage}>
                  <input
                    type="text"
                    placeholder="اكتب رسالة..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                  />
                  <button type="submit" disabled={!newMessage.trim()}>
                    <FaPaperPlane />
                  </button>
                </form>
              </>
            ) : (
              <div className="no-conversation-selected">
                <FaComments />
                <p>اختر محادثة للبدء</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
