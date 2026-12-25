import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/globali/Logo';
import BackButton from '../components/globali/Backbutton';
import Footer from '../components/globali/Footer';
import { API_URL } from '../config';

const ChefCreationPage = () => {
    const navigate = useNavigate();

    const [chefData, setChefData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        bio: "",
        image_profilo: "",
        main_image: "",
        rating: 0,
        reviews: 0,
        category: "",
        address: "",
        zone: ""
    });
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setChefData({ ...chefData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        if (chefData.password !== chefData.confirmPassword) {
            setError("Le password non corrispondono.");
            return;
        }

        try {
            const response = await fetch(`${API_URL}/api/chefs`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...chefData, recipes: [] })
            });

            if (response.ok) {
                const result = await response.json();
                alert('Profilo creato con successo!');
                navigate(`/chef-account/${result.chef._id}`);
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
                    👨‍🍳 Crea il Tuo Profilo Chef
                </h1>

                {error && <p className="text-red-500">{error}</p>}

                {/* Campo Nome */}
                <div>
                    <label className="block text-lg font-semibold text-gray-700 mb-2">Nome dello Chef</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Es. Nonna Teresa"
                        value={chefData.name}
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
                        placeholder="Es. chef@example.com"
                        value={chefData.email}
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
                        value={chefData.password}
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
                        value={chefData.confirmPassword}
                        onChange={handleChange}
                        className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                        required
                    />
                </div>

                {/* Campo Biografia */}
                <div>
                    <label className="block text-lg font-semibold text-gray-700 mb-2">Biografia</label>
                    <textarea
                        name="bio"
                        placeholder="Descrivi brevemente la tua esperienza culinaria"
                        value={chefData.bio}
                        onChange={handleChange}
                        rows="4"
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
                        value={chefData.image_profilo}
                        onChange={handleChange}
                        className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                        required
                    />
                </div>

                {/* Campo Immagine in evidenza */}
                <div>
                    <label className="block text-lg font-semibold text-gray-700 mb-2">URL Immagine in evidenza</label>
                    <input
                        type="url"
                        name="main_image"
                        placeholder="https://example.com/image.jpg"
                        value={chefData.main_image}
                        onChange={handleChange}
                        className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                        required
                    />
                </div>

                {/* Campo Categoria */}
                <div>
                    <label className="block text-lg font-semibold text-gray-700 mb-2">Categoria</label>
                    <input
                        type="text"
                        name="category"
                        placeholder="Es. Cucina Napoletana"
                        value={chefData.category}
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
                        value={chefData.zone}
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
                        value={chefData.address}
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

export default ChefCreationPage;
