import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Logo from '../components/globali/Logo';
import BackButton from '../components/globali/Backbutton';
import Footer from '../components/globali/Footer';
import { API_URL } from '../config';

const UserAccountPage = () => {
    const { id } = useParams();
    const [user, setUser] = useState(null);
    const [updatedUserDetails, setUpdatedUserDetails] = useState({
        name: "",
        email: "",
        image_profilo: "",
        address: "",
        zone: ""
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showDetailsForm, setShowDetailsForm] = useState(false);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await fetch(`${API_URL}/api/users/${id}`);
                if (!response.ok) throw new Error('Utente non trovato');
                const data = await response.json();
                setUser(data);

                // Inizializza lo stato con i dettagli correnti dell'utente
                setUpdatedUserDetails({
                    name: data.name || "",
                    email: data.email || "",
                    image_profilo: data.image_profilo || "",
                    address: data.address || "",
                    zone: data.zone || ""
                });

                setLoading(false);
            } catch (error) {
                setError(error.message);
                setLoading(false);
            }
        };
        fetchUser();
    }, [id]);

    const handleDetailsChange = (e) => {
        setUpdatedUserDetails({ ...updatedUserDetails, [e.target.name]: e.target.value });
    };

    const updateUserDetails = async () => {
        try {
            const response = await fetch(`${API_URL}/api/users/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedUserDetails)
            });

            if (!response.ok) {
                throw new Error('Errore durante l\'aggiornamento dei dettagli dell\'utente.');
            }

            const updatedResponse = await fetch(`${API_URL}/api/users/${id}`);
            if (!updatedResponse.ok) {
                throw new Error('Errore nel recupero dei dettagli aggiornati dell\'utente.');
            }

            const updatedUser = await updatedResponse.json();
            setUser(updatedUser);
            alert('Dettagli aggiornati con successo!');
            setShowDetailsForm(false);
        } catch (error) {
            alert('Errore di connessione al server.');
        }
    };

    if (loading) {
        return <p className="text-center text-2xl">Caricamento...</p>;
    }

    if (error) {
        return <p className="text-center text-2xl text-red-600">Errore: {error}</p>;
    }

    return user ? (
        <div className="min-h-screen w-screen bg-gradient-to-br from-orange-100 via-orange-300 to-orange-600 p-10 font-sans">
            <div className="flex justify-between items-center mb-8">
                <Logo />
                <BackButton label = "Torna alla cucina" to={`/explore-cuisine/${id}`}/>
            </div>

            <div
                className="relative text-center mb-10 p-10 rounded-lg shadow-lg"
                style={{
                    backgroundImage: `url(${user.image_profilo})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <img
                    src={user.image_profilo}
                    alt={user.name}
                    className="w-52 h-52 rounded-full object-cover mx-auto mb-6 border-4 border-white"
                />
            </div>

            <div className="text-center mb-10">
                <h1 className="text-5xl font-extrabold text-black bg- inline-block p-2">{user.name}</h1>
                <p className="text-lg text-gray-700 mt-2"><strong>📧 Email: </strong>{user.email}</p>
                <p className="text-lg text-gray-700 mt-2"><strong>📍 Zona: </strong>{user.zone}</p>
                <p className="text-lg text-gray-700 mt-2"><strong>🏠 Indirizzo: </strong>{user.address}</p>
            </div>

            <div className="mt-10 flex space-x-4">
                <button 
                    onClick={() => setShowDetailsForm(!showDetailsForm)}
                    className="w-1/2 bg-blue-500 p-4 rounded-lg text-white font-bold hover:bg-blue-600 transition-all duration-300 max-w-lg mx-auto"
                >
                    {showDetailsForm ? '❌ Chiudi Modifica Dettagli' : '✏️ Modifica Dettagli Utente'}
                </button>
            </div>

            {showDetailsForm && (
                <form 
                    className=" space-y-4 bg-white p-6 rounded-lg shadow-lg my-10 max-w-lg mx-auto" 
                    onSubmit={(e) => {
                        e.preventDefault(); 
                        updateUserDetails();
                    }}
                >
                    <h2 className="text-3xl font-bold text-blue-600 mb-4">✏️ Modifica Dettagli Utente</h2>
                    <input 
                        type="text" 
                        name="name" 
                        placeholder="Nome" 
                        value={updatedUserDetails.name}
                        onChange={handleDetailsChange} 
                        className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500" 
                        required
                    />

                    <input 
                        type="email" 
                        name="email" 
                        placeholder="Email" 
                        value={updatedUserDetails.email}
                        onChange={handleDetailsChange} 
                        className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500" 
                        required
                    />

                    <input 
                        type="url" 
                        name="image_profilo" 
                        placeholder="URL Immagine Profilo" 
                        value={updatedUserDetails.image_profilo}
                        onChange={handleDetailsChange} 
                        className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500" 
                        required
                    />

                    <input 
                        type="text" 
                        name="zone" 
                        placeholder="Zona" 
                        value={updatedUserDetails.zone}
                        onChange={handleDetailsChange} 
                        className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500" 
                        required
                    />

                    <input 
                        type="text" 
                        name="address" 
                        placeholder="Indirizzo" 
                        value={updatedUserDetails.address}
                        onChange={handleDetailsChange} 
                        className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500" 
                        required
                    />

                    <button 
                        type="submit" 
                        className="w-full bg-blue-500 p-4 rounded-lg text-white font-bold hover:bg-blue-600 transition-all duration-300"
                    >
                        Aggiorna Dettagli
                    </button>
                </form>
            )}

            <Footer />
        </div>
    ) : (
        <p className="text-center text-2xl">Caricamento...</p>
    );
};

export default UserAccountPage;
