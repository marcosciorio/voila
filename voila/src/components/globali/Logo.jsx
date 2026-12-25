// src/components/Logo.jsx
import { Link } from 'react-router-dom';
import LogoImage from '../../images/voila-logo.png'; 

const Logo = () => {
    return (
        <Link to="/home" className="flex items-center gap-2">
            {/* <img 
                src={LogoImage} 
                alt="Logo Voilà" 
                className="w-12 h-12 object-cover"
            /> */}
            <h1 className="text-3xl font-bold text-orange-600">Voilà! 🍽️</h1>
        </Link>
    );
};

export default Logo;
