import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Logo from '../components/globali/Logo';
import BackButton from '../components/globali/Backbutton';
import Footer from '../components/globali/Footer';
import { API_URL } from '../config';


const ChefAccountPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [chef, setChef] = useState(null);
    const [newRecipe, setNewRecipe] = useState({
        title: "",
        image: "",
        video: "",
        description: ""
    });
    const [updatedChefDetails, setUpdatedChefDetails] = useState({
        name: "",
        category: "",
        zone: "",
        address: "",
        main_image: "",
        bio: ""
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [showDetailsForm, setShowDetailsForm] = useState(false);

    useEffect(() => {
        const fetchChef = async () => {
            try {
                const response = await fetch(`${API_URL}/api/chefs/${id}`);
                if (!response.ok) throw new Error('Chef non trovato');
                const data = await response.json();
                setChef(data);

                if (data.recipes && data.recipes.length > 0) {
                    setSelectedRecipe(data.recipes[0]);
                }

                // Inizializza lo stato con i dettagli correnti dello chef
                setUpdatedChefDetails({
                    name: data.name || "",
                    image_profilo: data.image_profilo || "",
                    category: data.category || "",
                    zone: data.zone || "",
                    address: data.address || "",
                    main_image: data.main_image || "",
                    bio: data.bio || ""
                });

                setLoading(false);
            } catch (error) {
                setError(error.message);
                setLoading(false);
            }
        };
        fetchChef();
    }, [id]);

    const handleRecipeChange = (e) => {
        setNewRecipe({ ...newRecipe, [e.target.name]: e.target.value });
    };

    const handleDetailsChange = (e) => {
        setUpdatedChefDetails({ ...updatedChefDetails, [e.target.name]: e.target.value });
    };

    const addRecipe = async () => {
        if (!newRecipe.title || !newRecipe.image || !newRecipe.description) {
            alert("Tutti i campi della ricetta sono obbligatori!");
            return;
        }

        try {
            const response = await fetch(`${API_URL}/api/chefs/${id}/recipes`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ recipe: newRecipe })
            });

            if (!response.ok) {
                throw new Error('Errore durante l\'aggiunta della ricetta.');
            }

            const updatedChef = await response.json();
            setChef(updatedChef.chef);
            alert('Ricetta aggiunta con successo!');
            setNewRecipe({ title: "", image: "", video: "", description: "" });
            setShowForm(false);
        } catch (error) {
            alert('Errore di connessione al server.');
        }
    };

    const updateChefDetails = async () => {
        try {
            const response = await fetch(`${API_URL}/api/chefs/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedChefDetails)
            });
    
            if (!response.ok) {
                throw new Error('Errore durante l\'aggiornamento dei dettagli dello chef.');
            }
    
            // Dopo aver aggiornato i dettagli, effettuo una nuova richiesta GET per ottenere i dettagli aggiornati
            const updatedResponse = await fetch(`${API_URL}/api/chefs/${id}`);
            if (!updatedResponse.ok) {
                throw new Error('Errore nel recupero dei dettagli aggiornati dello chef.');
            }
    
            const updatedChef = await updatedResponse.json();
            setChef(updatedChef);  // Aggiorno lo stato con i dettagli aggiornati dello chef
            alert('Dettagli aggiornati con successo!');
            setShowDetailsForm(false); // Chiudo il form di modifica
        } catch (error) {
            alert('Errore di connessione al server.');
        }
    };

    const deleteRecipe = async (recipe) => {
        try {
            const response = await fetch(`${API_URL}/api/chefs/${id}/recipes/${recipe._id}`, { // Usa _id invece di id
                method: 'DELETE',
            });
            if (!response.ok) throw new Error('Errore durante la cancellazione della ricetta.');
    
            // Effettua una nuova richiesta per aggiornare la pagina
            const updatedResponse = await fetch(`${API_URL}/api/chefs/${id}`);
            if (!updatedResponse.ok) throw new Error('Errore durante l\'aggiornamento dello chef.');
    
            const updatedChef = await updatedResponse.json();
            setChef(updatedChef);
            setSelectedRecipe(updatedChef.recipes[0] || null);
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

    return chef ? (
        <div className="min-h-screen w-screen bg-gradient-to-br from-orange-100 via-orange-300 to-orange-600 p-10 font-sans">
            <div className="flex justify-between items-center mb-8">
                    <Logo />
                    
                    <BackButton />
                </div>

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

                <button
                        onClick={() => navigate(`/chef-chat/${id}`)}
                        className="bg-violet-500 rounded-lg text-lg my-5 px-8 text-white font-bold hover:bg-violet-600 transition-all duration-300 "
                    >
                        Messaggi {/* Icona della chat */}
                </button>
            </div>
            
            <div className="text-center mb-10">
                <h1 className="text-5xl font-extrabold text-black bg- inline-block p-2">{chef.name}</h1>            
                <p className="text-lg text-gray-700 mt-2"><strong>🍽️ Categoria: </strong>{chef.category}</p>
                <p className="text-lg text-gray-700 mt-2"><strong>📍 Zona: </strong>{chef.zone}</p>
                <p className="text-lg text-gray-700 mt-2"><strong>🏠 Indirizzo: </strong>{chef.address}</p>
                <p className="text-lg text-gray-700 mt-4">{chef.bio}</p>
                
            </div>

            <div className="grid grid-cols-2 gap-12">
                <div>
                    <h2 className="text-4xl font-bold text-orange-600 mb-6">📜 Le Tue Ricette</h2>
                    {chef.recipes && chef.recipes.length > 0 ? (
                        <ul className="space-y-4">
                            {chef.recipes.map((recipe, index) => (
                                <li
                                    key={index}
                                    onClick={() => setSelectedRecipe(recipe)}
                                    className={`relative cursor-pointer p-4 bg-white rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 ${
                                        selectedRecipe === recipe ? 'border-2 border-orange-500' : ''
                                    }`}
                                >
                                    <h3 className="text-2xl font-bold text-gray-900">{recipe.title}</h3>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation(); //ferma l'evento verso il genitore
                                            deleteRecipe(recipe);
                                        }}
                                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-700 transition duration-300"
                                    >
                                        🗑️
                                    </button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-lg text-gray-500">
                            Non ci sono ricette, aggiungine delle nuove!
                        </p>
                    )}
                </div>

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

            <div className="mt-10 flex space-x-4 ">
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="w-1/2 bg-green-500 p-4 rounded-lg text-white font-bold hover:bg-green-600 transition-all duration-30  "
                >
                    {showForm ? '❌ Chiudi Form' : '➕ Aggiungi una Nuova Ricetta'}
                </button>

                <button 
                    onClick={() => setShowDetailsForm(!showDetailsForm)}
                    className="w-1/2 bg-blue-500 p-4 rounded-lg text-white font-bold hover:bg-blue-600 transition-all duration-300"
                >
                    {showDetailsForm ? '❌ Chiudi Modifica Dettagli' : '✏️ Modifica Dettagli Chef'}
                </button>                
            </div>

            {showDetailsForm && (
                    <form 
                        className="space-y-4 bg-white p-6 rounded-lg shadow-lg my-10 max-w-lg mx-auto" 
                        onSubmit={(e) => {
                            e.preventDefault(); 
                            updateChefDetails();
                        }}
                    >
                        <h2 className="text-3xl font-bold text-blue-600 mb-4">✏️ Modifica Dettagli Chef</h2>
                        <input 
                            type="text" 
                            name="name" 
                            placeholder="Nome" 
                            value={updatedChefDetails.name}
                            onChange={handleDetailsChange} 
                            className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500" 
                            required
                        />

                        <textarea 
                            name="bio" 
                            placeholder="Biografia" 
                            value={updatedChefDetails.bio}
                            onChange={handleDetailsChange} 
                            className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500" 
                            required
                        />
                        <input 
                            type="text" 
                            name="category" 
                            placeholder="Categoria" 
                            value={updatedChefDetails.category} 
                            onChange={handleDetailsChange} 
                            className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500" 
                            
                        />                            

                        <input 
                            type="url"
                            name = "image_profilo"
                            value={updatedChefDetails.image_profilo} 
                            onChange={handleDetailsChange} 
                            className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500" 
                            required
                        />
                        
                        <input 
                            type="url" 
                            name="main_image" 
                            placeholder="URL Immagine in evidenza" 
                            value={updatedChefDetails.main_image} 
                            onChange={handleDetailsChange} 
                            className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500" 
                            required
                        />

                        <input 
                            type="text" 
                            name="zone" 
                            placeholder="Zona" 
                            value={updatedChefDetails.zone} 
                            onChange={handleDetailsChange} 
                            className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500" 
                            required
                        />
                        <input 
                            type="text" 
                            name="address" 
                            placeholder="Indirizzo" 
                            value={updatedChefDetails.address} 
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

            {showForm && (
                <form
                    className="space-y-4 bg-white p-6 rounded-lg shadow-lg my-10 max-w-lg mx-auto "
                    onSubmit={(e) => {
                        e.preventDefault();
                        addRecipe();
                    }}
                >
                    <h2 className="text-3xl font-bold text-orange-600 mb-4">➕ Aggiungi una Nuova Ricetta</h2>
                    <input
                        type="text"
                        name="title"
                        placeholder="Nome Ricetta"
                        value={newRecipe.title}
                        onChange={handleRecipeChange}
                        className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-orange-500"
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Descrizione"
                        value={newRecipe.description}
                        onChange={handleRecipeChange}
                        className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-orange-500"
                        required
                    />

                    <input
                        type="url"
                        name="image"
                        placeholder="URL Immagine"
                        value={newRecipe.image}
                        onChange={handleRecipeChange}
                        className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-orange-500"
                        required
                    />

                    <input
                        type="url"
                        name="video"
                        placeholder="URL Video (opzionale)"
                        value={newRecipe.video}
                        onChange={handleRecipeChange}
                        className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-orange-500"
                    />

                    <button
                        type="submit"
                        className="w-full bg-orange-500 p-4 rounded-lg text-white font-bold hover:bg-orange-600 transition-all duration-300"
                    >
                        Aggiungi Ricetta
                    </button>
                </form>
            )}

            <Footer />
        </div>
    ) : (
        <p className="text-center text-2xl">Caricamento...</p>
    );
};

export default ChefAccountPage;
