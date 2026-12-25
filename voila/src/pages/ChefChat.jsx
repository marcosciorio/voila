import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Logo from "../components/globali/Logo";
import BackButton from "../components/globali/Backbutton";
import Footer from "../components/globali/Footer";
import ChatConversation from "../components/Chef-Chat/ChatConversation";
import { API_URL } from '../config';

const ChatChef = () => {
  const { chefId } = useParams(); // ID dello chef passato come parametro
  const [chats, setChats] = useState([]); // Lista di chat aperte
  const [selectedChat, setSelectedChat] = useState(null); // Chat selezionata

  // Caricamento delle chat dello chef
  useEffect(() => {
    const fetchChats = async () => {
      try {
        const response = await fetch(`${API_URL}/api/chef-chats/${chefId}`);
        if (!response.ok) throw new Error("Errore nel caricamento delle chat.");
        const data = await response.json();
        setChats(data);
        //console.log("Chat disponibili:", data);
      } catch (error) {
        console.error("Errore nel caricamento delle chat:", error);
      }
    };

    fetchChats();
  });

  // Gestione clic su una chat
  const handleChatClick = (chat) => {
    setSelectedChat(chat);
  };

  useEffect(() => {
  console.log("Nuova chat selezionata:", selectedChat);
}, [selectedChat]);


  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-orange-100 via-orange-300 to-orange-600 p-10 font-sans">
      <div className="flex justify-between items-center mb-8">
        <Logo />
        <BackButton label="Torna al tuo profilo" to={`/chef-account/${chefId}`} />
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Lista delle Chat */}
        <div className="col-span-1 bg-white p-4 rounded-2xl shadow">
          <h2 className="text-xl font-bold mb-4 text-black">Le tue Chat</h2>
          <ul>
            {chats.map((chat) => (
              <li
                key={chat.chat._id}
                className={`p-2 rounded-lg cursor-pointer ${
                  selectedChat?.chat._id === chat.chat._id ? "bg-orange-200" : ""
                }`}
                onClick={() => handleChatClick(chat)}
              >
                <p className="font-medium text-black">{chat.user_name || "Utente sconosciuto"}</p>
                <p className="text-sm text-gray-600">
                  Ultimo messaggio: {chat.chat.messages[chat.chat.messages.length - 1]?.text || "Nessun messaggio"}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Dettagli della Chat */}
        <div className="col-span-2 bg-white p-4 rounded-2xl shadow">
          {selectedChat ? (
            <ChatConversation
              key={selectedChat.chat.conversationId} // Forza il re-render quando cambia la chat
              chefId={chefId}
              conversationId={selectedChat.chat.conversationId}
              userName={selectedChat.user_name}
              initialMessages={selectedChat.chat.messages}
            />
          ) : (
            <p>Seleziona una chat per iniziare.</p>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ChatChef;
