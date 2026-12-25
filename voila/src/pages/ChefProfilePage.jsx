import { useParams } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import ErrorPage from '../components/globali/ErrorPage';
import Logo from '../components/globali/Logo';
import BackButton from '../components/globali/Backbutton';
import Footer from '../components/globali/Footer';
import { API_URL } from '../config';

// Connessione al server Socket.IO
const socket = io(API_URL);

const ChefProfilePage = () => {
  const { id, userid } = useParams(); // ID dello chef (id) e dell'utente (userid)
  const [chef, setChef] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Stato chat
  const [chatMessages, setChatMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const chatContainerRef = useRef(null); // Referenza per scorrere automaticamente la chat

  useEffect(() => {
    const fetchChef = async () => {
      try {
        const response = await fetch(`${API_URL}/api/chefs/${id}`);
        if (!response.ok) throw new Error('Chef non trovato');
        const data = await response.json();
        setChef(data);

        setSelectedRecipe(data.recipes.length > 0 ? data.recipes[0] : null);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    const fetchChat = async () => {
      try {
        const conversationId = `${userid}-${id}`;
        const response = await fetch(`${API_URL}/api/chats/${conversationId}`);

        if (!response.ok) {
          if (response.status === 404) {
            console.log("Nessuna chat trovata, verrà creata al primo messaggio.");
            return;
          }
          throw new Error('Errore nel recupero della chat');
        }

        const data = await response.json();
        setChatMessages(data.messages || []);
      } catch (err) {
        console.error('Errore nel recupero della chat:', err);
      }
    };

    fetchChef();
    fetchChat();

    const conversationId = `${userid}-${id}`;
    socket.emit('joinConversation', conversationId);

    socket.on('newMessage_fromChef_toUser', (message) => {
      console.log("Nuovo messaggio ricevuto dallo chef:", message);
      setChatMessages((prev) => [...prev, message]);
    });

    return () => {
      socket.off('newMessage_fromChef_toUser');
    };
  }, [id, userid]);

  // Scorri automaticamente ai messaggi più recenti
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatMessages]);

  // Invio messaggio (utente => chef)
  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const conversationId = `${userid}-${id}`;

    const messageData = {
      conversationId,
      sender: userid,    // l'utente manda
      receiver: id,      // chef destinatario
      text: newMessage
    };

    socket.emit('sendMessage_fromUser_toChef', messageData);
    console.log("Nuovo messaggio inviato dall'user:", messageData);

    setChatMessages((prev) => [
      ...prev,
      {
        ...messageData,
        createdAt: new Date().toISOString()
      }
    ]);

    // Pulizia input
    setNewMessage("");
  };

  if (loading) {
    return <p className="text-center text-2xl">Caricamento...</p>;
  }

  if (error) {
    return (
      <ErrorPage
        message="Lo chef che stai cercando sembra essere scappato dalla cucina! 🍽️"
        buttonLabel="Torna alla Cucina"
        buttonLink={`/explore-cuisine/${userid}`}
      />
    );
  }

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-orange-100 via-orange-300 to-orange-600 p-10 font-sans">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <Logo />
        <BackButton label="Torna alla cucina" to={`/explore-cuisine/${userid}`} />
      </div>

      {/* Immagine principale e profilo chef */}
      <div
        className="relative text-center mb-10 p-10 rounded-lg shadow-lg"
        style={{
          backgroundImage: `url(${chef.main_image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <img
          src={chef.image_profilo}
          alt={chef.name}
          className="w-52 h-52 rounded-full object-cover mx-auto mb-6 border-4 border-white"
        />
      </div>

      <div className="text-center mb-10">
        <h1 className="text-5xl font-extrabold text-black">{chef.name}</h1>
        <p className="text-lg text-gray-700 mt-2">
          <strong>📍 Zona: </strong>{chef.zone}
        </p>
        <p className="text-lg text-gray-700 mt-2">
          <strong>🏠 Indirizzo: </strong>{chef.address}
        </p>
        <p className="text-lg text-gray-700 mt-4">{chef.bio}</p>
      </div>

      {/* Sezione Ricette & Ricetta selezionata */}
      <div className="grid grid-cols-2 gap-12">
        <div>
          <h2 className="text-4xl font-bold text-orange-600 mb-6">📜 Le Ricette di {chef.name}</h2>
          {chef.recipes.length > 0 ? (
            <ul className="space-y-4">
              {chef.recipes.map((recipe, index) => (
                <li
                  key={index}
                  onClick={() => setSelectedRecipe(recipe)}
                  className={`cursor-pointer p-4 bg-white rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 ${
                    selectedRecipe === recipe ? 'border-2 border-orange-500' : ''
                  }`}
                >
                  <h3 className="text-2xl font-bold text-gray-900">{recipe.title}</h3>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-lg text-gray-700 mt-4">
              🍽️ Questo chef non ha ancora condiviso le sue deliziose ricette! Resta sintonizzato! 🍴
            </p>
          )}
        </div>

        {/* Dettaglio della ricetta selezionata */}
        <div>
          {selectedRecipe && (
            <div className="p-8 bg-white rounded-lg shadow-2xl">
              <h2 className="text-4xl font-bold text-black mb-4">{selectedRecipe.title}</h2>
              <img
                src={selectedRecipe.image}
                alt={selectedRecipe.title}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <p className="text-lg text-gray-700 mb-4">{selectedRecipe.description}</p>

              {/* Video YouTube o altro */}
              {selectedRecipe?.video && selectedRecipe.video.includes("youtube.com") ? (
                <iframe
                  src={selectedRecipe.video.replace("watch?v=", "embed/")}
                  className="w-full h-72 mt-4 rounded-lg"
                  allowFullScreen
                />
              ) : (
                selectedRecipe?.video && (
                  <iframe
                    src={selectedRecipe.video}
                    className="w-full h-72 mt-4 rounded-lg"
                    allowFullScreen
                  />
                )
              )}
            </div>
          )}
        </div>
      </div>

      {/* Riquadro della chat */}
      <div className="mt-10 p-6 bg-white rounded-lg shadow-lg max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-600 mb-4">💬 Chat con {chef.name}</h2>

        {/* Lista dei messaggi */}
        <div
          className="h-64 overflow-y-auto border border-gray-300 p-4 rounded-lg mb-4 bg-gray-50"
          ref={chatContainerRef}
        >
          {chatMessages.length > 0 ? (
            chatMessages.map((message, index) => {
              const isUserSender = message.sender === userid;
              return (
                <div
                  key={index}
                  className={`mb-2 ${isUserSender ? 'text-right' : 'text-left'}`}
                >
                  <p
                    className={`inline-block p-3 rounded-lg ${
                      isUserSender ? 'bg-blue-500 text-white' : 'bg-gray-200 text-black'
                    }`}
                  >
                    {message.text}
                  </p>
                </div>
              );
            })
          ) : (
            <p className="text-gray-500">Nessun messaggio ancora. Scrivi il primo messaggio!</p>
          )}
        </div>

        {/* Input per invio messaggio */}
        <div className="flex items-center gap-4">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Scrivi un messaggio..."
            className="flex-grow p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSendMessage}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all duration-300"
          >
            Invia
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ChefProfilePage;
