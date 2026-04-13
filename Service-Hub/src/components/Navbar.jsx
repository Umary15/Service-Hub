import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Get current user
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate('/');
  }

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          Campus Plug
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/browse" className="hover:text-indigo-600 font-medium">
            Browse Freelancers
          </Link>

{user ? (
  <>
    <Link to="/my-profile" className="hover:text-indigo-600 font-medium">
      My Profile
    </Link>
    <button 
      onClick={handleLogout} 
      className="text-red-600 hover:text-red-700 font-medium"
    >
      Logout
    </button>
  </>
) : (
  <Link 
    to="/register" 
    className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl hover:bg-indigo-700 transition"
  >
    Join as Freelancer
  </Link>
)}

        </div>
      </div>
    </nav>
  );
}