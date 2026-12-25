import { Link } from 'react-router-dom';

const BackButton = ({ to = "/home", label = "Torna alla Home", variant = "default" }) => {
    // Stili di base e avanzati condizionali
    const baseStyle = "text-lg font-semibold text-black hover:text-orange-600 transition-all duration-300";
    const graphicStyle = "bg-gradient-to-r from-orange-400 to-red-500 text-white font-bold py-4 px-12 rounded-full text-2xl shadow-lg hover:text-white hover:shadow-2xl hover:scale-110 transition-all duration-300 transform focus:outline-none focus:ring-4 focus:ring-orange-300";

    return (
        <Link 
            to={to}
            className={variant === "graphic" ? graphicStyle : baseStyle}
        >
            🔙 {label}
        </Link>
    );
};

export default BackButton;
