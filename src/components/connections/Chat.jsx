import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { createSocketConnection } from "../../utils/socket";
import { useSelector } from "react-redux";

const Chat = () => {
  const { toUserID } = useParams();
  const [messages, setMessages] = useState([
    { firstName: "Mark", text: "Hey" },
    { firstName: "Elon", text: "Hello" },
  ]);
  const [newMessage, setNewMessage] = useState();
  const currentUser = useSelector((state) => state.user);
  const userId = currentUser?._id;
  const targetUserId = toUserID;
  useEffect(() => {
    console.log("targetUserId", targetUserId);

    if (!targetUserId) {
      return;
    }
    const socket = createSocketConnection();
    socket.emit("joinChat", {
      firstName: currentUser?.firstName,
      userId,
      targetUserId,
    });

    socket.on("messagereceived", ({ firstName, text }) => {
      console.log("in message receuved", { firstName, text });
      setMessages((messages) => [...messages, { firstName, text }]);
    });
    return () => {
      socket.disconnect();
    };
  }, [userId, targetUserId]);

  const sendMessage = () => {
    const socket = createSocketConnection();
    socket.emit("sendMessage", {
      firstName: currentUser?.firstName,
      userId,
      targetUserId,
      text: newMessage,
    });
    setMessages([...messages, { firstName, newMessage }]);
    setNewMessage("");
  };
  return (
    <>
      <div className="w-1/2 mx-auto  m-5 h-[70vh]">
        {/* <h1>Chat</h1> */}
        <div className="p-3">
          {messages.map((msg, index) => {
            return (
              <>
                <div className="chat chat-start" key={index}>
                  <div className="chat-image avatar">
                    <div className="w-10 rounded-full">
                      <img
                        alt="Tailwind CSS chat bubble component"
                        src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp"
                      />
                    </div>
                  </div>
                  <div className="chat-header">
                    {msg.firstName}
                    <time className="text-xs opacity-50"></time>
                  </div>
                  <div className="chat-bubble">{msg.text}</div>
                  <div className="chat-footer opacity-50"></div>
                </div>
              </>
            );
          })}
        </div>
        <div className="p-5 border-gray-600 flex items-center gap-2">
          <input
            type="text"
            placeholder="Type here"
            className="input"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </>
  );
};

export default Chat;
