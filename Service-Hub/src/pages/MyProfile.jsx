import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useNavigate, Link } from 'react-router-dom';

export default function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadMyProfile();
  }, []);

  async function loadMyProfile() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate('/login');
      return;
    }

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (error && error.code !== 'PGRST116') {
      console.error(error);
    }
    setProfile(data);
    setLoading(false);
  }

  if (loading) return <p className="text-center py-20">Loading your profile...</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">My Profile</h1>
        <Link
          to="/profile-setup"
          className="bg-indigo-600 text-white px-6 py-3 rounded-2xl hover:bg-indigo-700"
        >
          Edit Profile
        </Link>
      </div>

      {!profile ? (
        <div className="bg-white rounded-3xl p-12 text-center">
          <p className="text-xl text-gray-600 mb-6">You haven't completed your profile yet</p>
          <Link to="/profile-setup" className="bg-indigo-600 text-white px-8 py-4 rounded-2xl text-lg">
            Complete Profile Now
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow overflow-hidden">
          <div className="h-56 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
          
          <div className="px-8 pb-10 -mt-12">
            <h2 className="text-4xl font-bold">{profile.full_name}</h2>
            <p className="text-2xl text-indigo-600 mt-1">{profile.category}</p>
            
            <div className="mt-6 text-gray-600 flex items-center gap-2">
              📍 {profile.location}
            </div>

            <div className="mt-10">
              <h3 className="font-semibold text-lg mb-4">About Me</h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {profile.bio || "No bio added yet."}
              </p>
            </div>

            {profile.portfolio_url && (
              <a href={profile.portfolio_url} target="_blank" className="text-indigo-600 hover:underline block mt-6">
                View Portfolio →
              </a>
            )}

            <a
              href={profile.whatsapp_link || `https://wa.me/${profile.phone_number?.replace(/\D/g,'')}`}
              target="_blank"
              className="mt-12 block w-full bg-green-600 hover:bg-green-700 text-white text-center py-5 rounded-2xl text-xl font-semibold"
            >
              Preview WhatsApp Button
            </a>
          </div>
        </div>
      )}
    </div>
  );
}