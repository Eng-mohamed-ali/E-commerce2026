import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from "./pages/login"
import Signup from "./pages/signup"
import Home from "./pages/home"
import Main from "./pages/main"
import AdminPage from './pages/admin';
import AdminLogin from './pages/admin_login';




function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}



export default App
