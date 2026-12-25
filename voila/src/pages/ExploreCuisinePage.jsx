import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Logo from '../components/globali/Logo';
import BackButton from '../components/globali/Backbutton';
import Footer from '../components/globali/Footer';
import { API_URL } from '../config';

const ExploreCuisinePage = () => {
    const [chefs, setChefs] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedZone, setSelectedZone] = useState("Tutte");
    const [selectedCategory, setSelectedCategory] = useState("Tutte");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [user, setUser] = useState(null); // Stato per l'utente loggato
    const { id } = useParams(); 
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUser = async () => {
            try {
                if (!id) {
                    navigate('/login-user'); // Reindirizza alla pagina di login se l'id non è presente
                    return;
                }

                const response = await fetch(`${API_URL}/api/users/${id}`);
                if (!response.ok) throw new Error('Errore nel recupero del profilo utente');

                const userData = await response.json();
                setUser(userData);
            } catch (error) {
                console.error(error);
            }
        };

        fetchUser();

        const fetchChefs = async () => {
            try {
                const response = await fetch(`${API_URL}/api/chefs`);
                if (!response.ok) throw new Error('Errore nel recupero dei dati');
                const data = await response.json();
                setChefs(data);
                setLoading(false);
            } catch (error) {
                setError(error.message);
                setLoading(false);
            }
        };

        fetchChefs();
    }, [id, navigate]);

    const uniqueZones = [...new Set(chefs.map(chef => chef.zone))];
    const uniqueCategories = [...new Set(chefs.map(chef => chef.category))];

    const filteredChefs = chefs.filter(chef =>
        (chef.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            chef.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            chef.zone.toLowerCase().includes(searchTerm.toLowerCase()) ||
            chef.address.toLowerCase().includes(searchTerm.toLowerCase())) &&
        (selectedZone === "Tutte" || chef.zone === selectedZone) &&
        (selectedCategory === "Tutte" || chef.category === selectedCategory)
    );

    if (loading) return <p className="text-center text-2xl">Caricamento...</p>;
    if (error) return <p className="text-center text-2xl text-red-600">Errore: {error}</p>;

    return (
        <div className="min-h-screen w-screen bg-gradient-to-br from-orange-100 via-orange-300 to-orange-600 text-center font-sans p-10">
            <div className="flex justify-between items-center mb-8 relative">
                <Logo />
                
                <BackButton to="/home" />
            </div>

            <div className="flex justify-center mb-10 gap-6 flex-wrap">
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="🔍 Cerca piatti, chef o città..."
                    className="p-3 w-80 rounded-full border-none shadow-md bg-white focus:outline-none focus:ring-4 focus:ring-orange-500 text-gray-700 placeholder-gray-400"
                />

                <select 
                    value={selectedZone} 
                    onChange={(e) => setSelectedZone(e.target.value)}
                    className="appearance-none w-72 p-4 rounded-full bg-white text-gray-700 shadow-md focus:outline-none  focus:ring-4 focus:ring-orange-500"
                >
                    <option value="Tutte">📍 Tutte le Zone</option>
                    {uniqueZones.map((zone, index) => (
                        <option key={index} value={zone}>{zone}</option>
                    ))}
                </select>

                <select 
                    value={selectedCategory} 
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className=" appearance-none w-72 p-4 rounded-full bg-white text-gray-700 shadow-md focus:outline-none  focus:ring-4 focus:ring-orange-500"
                >
                    <option value="Tutte">🍽️ Tutte le Categorie</option>
                    {uniqueCategories.map((category, index) => (
                        <option key={index} value={category}>{category}</option>
                    ))}
                </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
                {filteredChefs.length > 0 ? (
                    filteredChefs.map((chef) => (
                        <Link 
                            to={`/chef/${chef._id}/${id}`} 
                            key={chef._id} 
                            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transform transition-all duration-300 cursor-pointer hover:scale-105"
                        >
                            <img 
                                src={chef.main_image} 
                                alt={chef.name} 
                                className="w-full h-52 object-cover rounded-lg mb-4"
                            />
                            <h2 className="text-2xl font-bold text-gray-900">{chef.name}</h2>
                            <p className="text-gray-500">{chef.category}</p>
                            <p className="text-gray-500"><strong>Zona: </strong>{chef.zone}</p>
                            <p className="text-gray-500"><strong>Indirizzo: </strong>{chef.address}</p>
                        </Link>
                    ))
                ) : (
                    <p className="text-2xl font-bold text-red-600">Nessun risultato trovato! 😔</p>
                )}
            </div>
            
            <Footer />

            {user && (
                    <button
                        onClick={() => navigate(`/user-account/${id}`)}
                        className="absolute top-6 left-1/2 transform -translate-x-1/2 p-3 rounded-full shadow-md bg-white hover:bg-gray-100 transition-all flex items-center gap-2"
                    >
                        <img
                            src={user.image_profilo}
                            alt="User Profile"
                            className="w-10 h-10 rounded-full object-cover border-2 border-orange-500"
                        />
                        <span className="text-gray-700 font-semibold"> {user.name}</span>
                    </button>
                )}
        </div>
    );
};

export default ExploreCuisinePage;
