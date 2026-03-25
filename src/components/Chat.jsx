import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function Chat() {
  const { id } = useParams(); // other user id
  const currentUser = JSON.parse(localStorage.getItem("user"));

  const API = "https://69c046f572ca04f3bcbae106.mockapi.io/api/v1/id";

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  // 🔹 Load messages
  useEffect(() => {
    axios.get(API).then((res) => {
      const allMessages = res.data.flatMap((u) => u.messages || []);

      const filtered = allMessages.filter(
        (m) =>
          (m.senderId === currentUser.id && m.receiverId === id) ||
          (m.senderId === id && m.receiverId === currentUser.id)
      );

      setMessages(filtered);
    });
  }, [id]);

  // 🔹 Send message
  const sendMessage = async () => {
    if (!text.trim()) return;

    const newMsg = {
      senderId: currentUser.id,
      receiverId: id,
      text,
      time: new Date().toISOString(),
    };

    try {
      // store message inside CURRENT USER
      const res = await axios.get(`${API}/${currentUser.id}`);
      const existing = res.data.messages || [];

      const updated = [...existing, newMsg];

      await axios.put(`${API}/${currentUser.id}`, {
        ...res.data,
        messages: updated,
      });

      setMessages((prev) => [...prev, newMsg]);
      setText("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6 flex flex-col h-[60vh] bg-white ">

      <h1 className="text-xl font-bold mb-4">Chat</h1>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto border p-4 rounded-lg bg-gray-50">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`mb-2 flex ${
              msg.senderId === currentUser.id
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <span
              className={`px-3 py-2 rounded-lg ${
                msg.senderId === currentUser.id
                  ? "bg-blue-500 text-white"
                  : "bg-gray-300"
              }`}
            >
              {msg.text}
            </span>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="mt-4 flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type message..."
          className="flex-1 border p-2 rounded-lg"
        />
        <button
          onClick={sendMessage}
          className="bg-indigo-500 text-white px-4 rounded-lg"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;