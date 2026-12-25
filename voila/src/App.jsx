import { BrowserRouter, Routes, Route } from 'react-router-dom';
import WelcomePage from './pages/WelcomePage'; 
import HomePage from './pages/HomePage';
import ExploreCuisinePage from './pages/ExploreCuisinePage';
import ChefProfilePage from './pages/ChefProfilePage';
import ChefCreationPage from './pages/ChefCreationPage';
import ChefAccountPage from './pages/ChefAccountPage';
import LoginPage from './pages/LoginPage';
import LoginUser from './pages/LoginUser';
import PrivateRoute from './components/globali/PrivateRoute';
import UserCreationPage from './pages/UserCreationPage';
import UserAccountPage from './pages/UserAccountPage';
import ChefChat from './pages/ChefChat';

function App() {
    return (
            <Routes>
                <Route path="/" element={<WelcomePage />} />
                <Route path="/home" element={<HomePage />} />
                <Route path="/explore-cuisine/:id/" element={<PrivateRoute pagina = "/login-user" > <ExploreCuisinePage/> </PrivateRoute>} />
                <Route path="/chef/:id/:userid" element={<PrivateRoute pagina = "/login-user" ><ChefProfilePage /> </PrivateRoute> } />
                <Route path="/become-chef" element={<ChefCreationPage />} />
                <Route path="/chef-account/:id" element={<PrivateRoute pagina = "/login-chef"><ChefAccountPage /></PrivateRoute>} />
                <Route path="/login-chef" element={<LoginPage />} />
                <Route path="/login-user" element={<LoginUser />} />
                <Route path="/register-user" element={<UserCreationPage />} />
                <Route path="/user-account/:id" element={<PrivateRoute pagina = "/login-user"> <UserAccountPage /></PrivateRoute>} />
                <Route path = "/chef-chat/:chefId" element = {<PrivateRoute pagina = "/login-user"> <ChefChat/> </PrivateRoute>}/>
            </Routes>
    );
}

export default App;
