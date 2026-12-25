import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ pagina, children }) => {
    const token = localStorage.getItem('authToken'); // Controlla se esiste un token di autenticazione

    if (!token) {
        return <Navigate to={pagina}/>; // Reindirizza alla pagina di login
    }

    return children; // Mostra la pagina privata se autenticato
};

export default PrivateRoute;
