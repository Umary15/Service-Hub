import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Register from './pages/Register';
import Login from './pages/Login';
import Browse from './pages/Browse';
import ProfileSetup from './pages/ProfileSetup';   // ← Add this
import FreelancerProfile from './pages/FreelancerProfile'; // ← Add this
import MyProfile from './pages/MyProfile';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile-setup" element={<ProfileSetup />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/freelancer/:id" element={<FreelancerProfile />} />
          <Route path="/my-profile" element={<MyProfile />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;