import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/globali/Logo';
import BackButton from '../components/globali/Backbutton';
import Footer from '../components/globali/Footer';
import { API_URL } from '../config';

const UserCreationPage = () => {
    const navigate = useNavigate();

    const [userData, setUserData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        image_profilo: "",
        address: "",
        zone: ""
    });
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setUserData({ ...userData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        if (userData.password !== userData.confirmPassword) {
            setError("Le password non corrispondono.");
            return;
        }

        try {
            const response = await fetch(`${API_URL}/api/register-user`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData)
            });

            if (response.ok) {
                const result = await response.json();
                alert('Profilo creato con successo!');
                navigate(`/explore-cuisine/${result.user._id}`);
            } else if (response.status === 409) {
                setError("L'email è già in uso. Scegli un'altra email.");
            } else {
                setError('Errore durante la creazione del profilo.');
            }
        } catch (error) {
            console.error('Errore di connessione:', error);
            setError('Errore di connessione al server.');
        }
    };

    return (
        <div className="min-h-screen w-screen bg-gradient-to-br from-orange-100 via-orange-300 to-orange-600 font-sans p-10">
            {/* Header con logo e pulsante */}
            <div className="flex justify-between items-center mb-8">
                <Logo />
                <BackButton to="/home" />
            </div>

            {/* Form con stile moderno */}
            <form onSubmit={handleSubmit} className="text-center mb-10 bg-white p-10 rounded-3xl shadow-2xl space-y-8 mx-80">
                <h1 className="text-5xl font-extrabold text-center text-orange-600 mb-8 drop-shadow-lg">
                    🧑‍🍳 Crea il Tuo Profilo Utente
                </h1>

                {error && <p className="text-red-500">{error}</p>}

                {/* Campo Nome */}
                <div>
                    <label className="block text-lg font-semibold text-gray-700 mb-2">Nome Utente</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Es. Mario Rossi"
                        value={userData.name}
                        onChange={handleChange}
                        className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                        required
                    />
                </div>

                {/* Campo Email */}
                <div>
                    <label className="block text-lg font-semibold text-gray-700 mb-2">Email</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Es. utente@example.com"
                        value={userData.email}
                        onChange={handleChange}
                        className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                        required
                    />
                </div>

                {/* Campo Password */}
                <div>
                    <label className="block text-lg font-semibold text-gray-700 mb-2">Password</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="Inserisci una password"
                        value={userData.password}
                        onChange={handleChange}
                        className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                        required
                    />
                </div>

                {/* Campo Conferma Password */}
                <div>
                    <label className="block text-lg font-semibold text-gray-700 mb-2">Conferma Password</label>
                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Ripeti la password"
                        value={userData.confirmPassword}
                        onChange={handleChange}
                        className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                        required
                    />
                </div>

                {/* Campo Immagine Profilo */}
                <div>
                    <label className="block text-lg font-semibold text-gray-700 mb-2">URL Immagine Profilo</label>
                    <input
                        type="url"
                        name="image_profilo"
                        placeholder="https://example.com/image.jpg"
                        value={userData.image_profilo}
                        onChange={handleChange}
                        className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                        required
                    />
                </div>

                {/* Campo Zona */}
                <div>
                    <label className="block text-lg font-semibold text-gray-700 mb-2">Zona</label>
                    <input
                        type="text"
                        name="zone"
                        placeholder="Es. Napoli"
                        value={userData.zone}
                        onChange={handleChange}
                        className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                        required
                    />
                </div>

                {/* Campo Indirizzo */}
                <div>
                    <label className="block text-lg font-semibold text-gray-700 mb-2">Indirizzo</label>
                    <input
                        type="text"
                        name="address"
                        placeholder="Via Roma 123, Napoli"
                        value={userData.address}
                        onChange={handleChange}
                        className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                        required
                    />
                </div>

                {/* Bottone di Invio con Effetto Hover */}
                <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-orange-500 to-red-500 p-4 rounded-lg text-white font-bold text-xl shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                    ✅ Crea il Tuo Profilo
                </button>
            </form>

            <Footer />
        </div>
    );
};

export default UserCreationPage;
