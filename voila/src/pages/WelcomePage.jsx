// src/pages/WelcomePage.jsx
import { Link } from 'react-router-dom';
import Footer from '../components/globali/Footer';

const WelcomePage = () => {
    return (
        <div className="h-screen w-screen flex flex-col items-center justify-center bg-gradient-to-br from-orange-100 via-orange-300 to-orange-600 text-center font-sans">
            {/* Titolo con Gradiente e Testo Grande */}
            <h1 
                className="text-6xl font-extrabold text-black drop-shadow-lg mb-6"
            >
                Benvenuto su Voilà! 🎉
            </h1>

            {/* Descrizione in Grigio Scuro per Massima Leggibilità */}
            <p className="text-lg text-gray-800 mb-10 max-w-xl leading-relaxed drop-shadow-md">
                Scopri la cucina autentica, fatta in casa con amore dai migliori chef casalinghi. 
                Assapora l'autenticità e supporta i talenti locali! 🍽️
            </p>

            {/* Pulsante con Gradiente e Effetti Moderni */}
            <Link 
                to="/home"
                className="bg-gradient-to-r  from-orange-400 to-red-500 500 text-white font-bold py-4 px-12
                rounded-full text-2xl shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 transform"
            >
                🚀 Iniziamo!
            </Link>

            {/* Footer Minimalista e Leggermente Opaco */}
            <Footer> </Footer>
        </div>
    );
};

export default WelcomePage;

// bg-gradient-to-r from-orange-400 to-red-500 text-white font-bold py-4 px-12 rounded-full text-2xl shadow-lg 
//                 hover:shadow-2xl hover:scale-110 transition-all duration-300 transform