import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { createSocketConnection } from "../../utils/socket";
import { useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../../utils/constants";

const Chat = () => {
  const { toUserID } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const currentUser = useSelector((state) => state.user);
  const userId = currentUser?._id;
  const targetUserId = toUserID;
  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!targetUserId || !userId) {
      return;
    }

    const socket = createSocketConnection();
    socketRef.current = socket;

    socket.emit("joinChat", {
      firstName: currentUser?.firstName,
      userId,
      targetUserId,
    });

    socket.on("messagereceived", ({ firstName, text }) => {
      setMessages((messages) => [...messages, { firstName, text }]);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [currentUser?.firstName, userId, targetUserId]);

  useEffect(() => {
    getPreviousChats();
  }, [targetUserId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getPreviousChats = async () => {
    if (!targetUserId) {
      return;
    }

    try {
      const res = await axios.get(
        `${BASE_URL}chat/getAllIndividualChats/${targetUserId}`,
        {
          withCredentials: true,
        },
      );

      const chats = res?.data;
      const previousMessages = (chats?.messages || []).map((chat) => ({
        firstName: chat.senderId.firstName,
        text: chat.text,
      }));

      setMessages(previousMessages);
    } catch (error) {
      console.log("Error fetching previous chats", error);
    }
  };

  const sendMessage = () => {
    const message = newMessage.trim();
    if (!message || !socketRef.current) {
      return;
    }

    socketRef.current.emit("sendMessage", {
      firstName: currentUser?.firstName,
      userId,
      targetUserId,
      text: message,
    });

    setMessages((prev) => [
      ...prev,
      { firstName: currentUser?.firstName, text: message },
    ]);
    setNewMessage("");
  };

  const handleSend = (e) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <div className="mx-auto my-6 h-[calc(100vh-10rem)] min-h-130 w-[96%] max-w-4xl">
      <div className="card h-full border border-base-300 bg-base-100 shadow-2xl">
        <div className="flex items-center justify-between border-b border-base-300 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="avatar placeholder">
              <div className="w-10 rounded-full bg-primary text-primary-content">
                <span className="text-sm font-semibold">
                  {(currentUser?.firstName || "U").slice(0, 1).toUpperCase()}
                </span>
              </div>
            </div>
            <div>
              <h2 className="text-base font-bold">Live Chat</h2>
              <p className="text-xs opacity-70">Stay connected in real time</p>
            </div>
          </div>
          <span className="badge badge-success badge-sm text-success-content">
            online
          </span>
        </div>

        <div className="flex-1 overflow-y-auto bg-base-200/30 px-3 py-4 sm:px-5">
          {messages.length === 0 ? (
            <div className="flex h-full items-center justify-center">
              <div className="rounded-box border border-dashed border-base-300 bg-base-100 px-5 py-4 text-center">
                <p className="font-medium">No messages yet</p>
                <p className="text-sm opacity-70">
                  Start the conversation below.
                </p>
              </div>
            </div>
          ) : (
            messages.map((msg, index) => (
              <div
                className={`chat ${currentUser?.firstName === msg.firstName ? "chat-end" : "chat-start"}`}
                key={`${msg.firstName}-${index}-${msg.text}`}
              >
                <div className="chat-image avatar">
                  <div className="w-10 rounded-full ring-1 ring-base-300 ring-offset-2 ring-offset-base-100">
                    <img
                      alt="User avatar"
                      src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp"
                    />
                  </div>
                </div>
                <div className="chat-header text-xs font-medium opacity-70">
                  {msg.firstName}
                </div>
                <div className="chat-bubble shadow-sm">{msg.text}</div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        <form
          onSubmit={handleSend}
          className="flex items-center gap-2 border-t border-base-300 bg-base-100 p-3 sm:p-4"
        >
          <input
            type="text"
            placeholder="Type your message..."
            className="input input-bordered w-full"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <button className="btn btn-primary px-6" type="submit">
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;
