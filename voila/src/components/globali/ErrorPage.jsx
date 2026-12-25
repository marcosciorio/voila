// src/components/ErrorPage.jsx
import Logo from './Logo';
import BackButton from './Backbutton';

const ErrorPage = ({ message = "Si è verificato un errore!", buttonLabel = "Torna alla Home", buttonLink = "/" }) => {
    return (
        <div className="h-screen w-screen bg-gradient-to-br from-orange-100 via-orange-300 to-orange-600 font-sans relative">
        
            {/* Contenuto centrato per il messaggio di errore */}
            <div className="flex flex-col items-center justify-center h-full text-center">
                <h1 className="text-8xl font-extrabold text-red-600 drop-shadow-lg mb-6 animate-bounce">
                    😕 Oops!
                </h1>
                <p className="text-2xl font-semibold text-gray-800 mb-8 animate-pulse">
                    {message}
                </p>
                
                {/* Pulsante di ritorno personalizzato */}
                <BackButton to={buttonLink} label={buttonLabel} variant="graphic" />
            </div>
        </div>
    );
};

export default ErrorPage;
