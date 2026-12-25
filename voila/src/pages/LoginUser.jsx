import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Logo from '../components/globali/Logo';
import Footer from '../components/globali/Footer';
import BackButton from '../components/globali/Backbutton';
import { API_URL } from '../config';

const LoginUser = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError(null);

        try {
            const response = await fetch(`${API_URL}/api/login-user`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            if (!response.ok) {
                // Controlla gli errori specifici del server
                if (response.status === 401) {
                    throw new Error('Email o password non valide.');
                }
                throw new Error('Errore durante il login. Riprova più tardi.');
            }

            const data = await response.json();

            // Salva il token di autenticazione nel localStorage
            localStorage.setItem('authToken', data.token);

            // Reindirizza l'utente alla pagina ExploreCuisine
            navigate(`/explore-cuisine/${data.userId}`);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="min-h-screen w-screen bg-gradient-to-br from-orange-100 via-orange-300 to-orange-600 p-10 font-sans">
            <div className="flex justify-between items-center mb-8">
                <Logo />
                <BackButton />
            </div>

            <form 
                onSubmit={handleLogin} 
                className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg mt-10 space-y-6"
            >
                <h1 className="text-3xl font-bold text-orange-600 text-center">👨‍🍳 Login Utente</h1>

                {error && (
                    <p className="text-red-500 text-center">{error}</p>
                )}

                <div>
                    <label htmlFor="email" className="block text-lg font-semibold text-gray-700 mb-2">Email</label>
                    <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        placeholder="Inserisci la tua email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                        required 
                    />
                </div>

                <div>
                    <label htmlFor="password" className="block text-lg font-semibold text-gray-700 mb-2">Password</label>
                    <input 
                        type="password" 
                        id="password" 
                        name="password" 
                        placeholder="Inserisci la tua password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                        required 
                    />
                </div>

                <button 
                    type="submit" 
                    className="w-full bg-orange-500 text-white p-4 rounded-lg font-bold hover:bg-orange-600 transition-all duration-300"
                >
                    Accedi
                </button>

                <div className="hover:underline text-center">
                    <Link to="/register-user" className="text-orange-500">
                        Non sei registrato? Clicca qui!
                    </Link>
                </div>
            </form>

            <Footer />
        </div>
    );
};

export default LoginUser;
