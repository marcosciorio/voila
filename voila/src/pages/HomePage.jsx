// src/pages/HomePage.jsx
import { Link } from 'react-router-dom';
import Footer from "../components/globali/Footer"

const HomePage = () => {
    return (
        <div className="h-screen w-screen flex flex-col items-center justify-center bg-gradient-to-br from-orange-100 via-orange-300 to-orange-600 text-center font-sans">
            
            {/* Titolo con Gradiente e Stile Moderno */}
            <h1 
                className="text-6xl font-extrabold text-black drop-shadow-lg mb-6"
            >
                Esplora la Cucina Locale 🍲
            </h1>

            {/* Descrizione Chiara e Leggibile */}
            <p className="text-lg text-gray-800 mb-10 max-w-xl leading-relaxed drop-shadow-md">
                Scopri i migliori piatti preparati con amore dai nostri chef casalinghi. 
                Supporta i talenti locali e vivi un'esperienza unica! 🌟
            </p>

            {/* Sezione con Due Pulsanti Centrati */}
            <div className="flex gap-8">
                {/* Pulsante "Diventa uno Chef" */}
                <Link 
                    to="/login-chef"
                    className="bg-gradient-to-r from-orange-400 to-red-500 text-white font-bold py-4 px-12
                    rounded-full text-2xl shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 transform focus:outline-none focus:ring-0"
                >
                    👨‍🍳 Diventa uno Chef
                </Link>

                {/* Pulsante "Scopri la Cucina Locale" */}
                <Link 
                    to="/login-user"
                    className="bg-gradient-to-r from-orange-400 to-red-500 text-white font-bold py-4 px-12
                    rounded-full text-2xl shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 transform focus:outline-none focus:ring-0"
                >
                    🍽️ Scopri la Cucina Locale
                </Link>
            </div>

            {/* Footer Minimalista */}
            <Footer> </Footer>
        </div>
    );
};

export default HomePage;
