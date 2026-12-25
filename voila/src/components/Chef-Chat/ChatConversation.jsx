import React, { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";
import { API_URL } from '../../config';

const ChatConversation = ({ chefId, conversationId, userName, initialMessages }) => {
  const [messages, setMessages] = useState(initialMessages || []); // Messaggi della conversazione
  const [newMessage, setNewMessage] = useState(""); // Messaggio da inviare
  const socketRef = useRef(); // Referenza per mantenere la connessione socket
  const chatContainerRef = useRef(null); // Referenza per scorrere i messaggi verso il basso

  // Creazione della connessione Socket.IO
  useEffect(() => {
    socketRef.current = io(API_URL);

    socketRef.current.on("connect", () => {
      console.log("Socket connesso:", socketRef.current.id);
    });

    // Unione alla stanza della conversazione
    socketRef.current.emit("joinConversation", conversationId);

    // Listener per i messaggi ricevuti
    socketRef.current.on("newMessage_fromUser_toChef", (message) => {
      console.log("Nuovo messaggio ricevuto dall'utente:", message);
      setMessages((prevMessages) => [...prevMessages, message]);
    });

    return () => {
      socketRef.current.disconnect();
      console.log("Socket disconnesso.");
    };
  }, [conversationId]);

  // Scorri automaticamente ai messaggi più recenti
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  // Invio di un nuovo messaggio
  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const messageData = {
      conversationId,
      sender: chefId,
      receiver: userName,
      text: newMessage.trim(),
    };

    console.log("Invio messaggio:", messageData);

    // Invia il messaggio tramite socket
    socketRef.current.emit("sendMessage_fromChef_toUser", messageData);

    // Aggiorna i messaggi localmente
    const newMessageObject = {
      ...messageData,
      createdAt: new Date().toISOString(),
    };

    setMessages((prevMessages) => [...prevMessages, newMessageObject]);

    setNewMessage("");
  };

  return (
    <>
      <h2 className="text-xl font-bold mb-4 text-black">Chat con {userName}</h2>
      <div
        className="h-96 overflow-y-auto mb-4 bg-gray-50 p-4 rounded-lg"
        ref={chatContainerRef}
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`p-3 mb-4 rounded-lg max-w-fit ${
              msg.sender === chefId
                ? "bg-orange-500 text-white self-end ml-auto"
                : "bg-gray-200 text-black self-start"
            }`}
          >
            <p>{msg.text}</p>
            <p className="text-xs text-gray-700 mt-2 text-right">
              {new Date(msg.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <input
          type="text"
          placeholder="Scrivi un messaggio..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="flex-grow p-2 border rounded-lg"
        />
        <button
          onClick={handleSendMessage}
          className="bg-orange-500 text-white px-4 py-2 rounded-lg"
        >
          Invia
        </button>
      </div>
    </>
  );
};

export default ChatConversation;
