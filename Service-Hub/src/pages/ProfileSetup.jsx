import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useNavigate } from 'react-router-dom';

export default function ProfileSetup() {
  const [form, setForm] = useState({
    full_name: '',
    phone_number: '',
    whatsapp_link: '',
    category: '',
    location: '',
    bio: '',
    portfolio_url: '',
    avatar_url: ''
  });

  const [avatarPreview, setAvatarPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
        return;
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (profile) {
        setForm(profile);
        if (profile.avatar_url) setAvatarPreview(profile.avatar_url);
      } else {
        setForm(prev => ({ ...prev, full_name: user.email?.split('@')[0] || '' }));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  async function handleAvatarUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setError('');

    try {
      const { data: { user } } = await supabase.auth.getUser();
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(fileName, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(fileName);

      setAvatarPreview(publicUrl);
      setForm({ ...form, avatar_url: publicUrl });

    } catch (err) {
      setError('Upload failed: ' + err.message);
      console.error(err);
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');

    const { data: { user } } = await supabase.auth.getUser();

    const { error } = await supabase
      .from('profiles')
      .upsert({
        id: user.id,
        ...form,
        whatsapp_link: form.whatsapp_link || `https://wa.me/${form.phone_number?.replace(/\D/g, '') || ''}`
      });

    if (error) {
      setError(error.message);
    } else {
      alert('✅ Profile saved successfully!');
      navigate('/my-profile');
    }
    setSaving(false);
  }

  if (loading) return <div className="text-center py-20">Loading profile...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow p-8">
        <h2 className="text-3xl font-bold text-center mb-2">Complete Your Profile</h2>
        <p className="text-center text-gray-600 mb-8">This is what clients will see</p>

        {error && <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-2xl mb-6">{error}</div>}

        {/* Avatar Section */}
        <div className="flex flex-col items-center mb-10">
          <div className="relative mb-4">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg bg-gray-100">
              {avatarPreview ? (
                <img src={avatarPreview} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-6xl">👤</div>
              )}
            </div>

            <label className="absolute bottom-1 right-1 bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-full cursor-pointer shadow">
              📸
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
                disabled={uploading}
              />
            </label>
          </div>
          <p className="text-sm text-gray-500">{uploading ? "Uploading avatar..." : "Tap to upload photo"}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Other form fields remain the same */}
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <input type="text" name="full_name" value={form.full_name} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-2xl" required />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Phone Number</label>
            <input type="tel" name="phone_number" value={form.phone_number} onChange={handleChange} placeholder="+2348012345678" className="w-full px-4 py-3 border border-gray-300 rounded-2xl" required />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <select name="category" value={form.category} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-2xl" required>
              <option value="">Select your service</option>
              <option value="Laundry">Laundry</option>
              <option value="Delivery">Delivery</option>
              <option value="Tech Help">Tech Help</option>
              <option value="Food">Food</option>
              <option value="Cleaning">Cleaning</option>
              <option value="Photography">Photography</option>
              <option value="Graphic Design">Graphic Design</option>
              <option value="Others">Others</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Location</label>
            <input type="text" name="location" value={form.location} onChange={handleChange} placeholder="e.g. Yaba, Lagos" className="w-full px-4 py-3 border border-gray-300 rounded-2xl" required />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Bio</label>
            <textarea name="bio" value={form.bio} onChange={handleChange} rows="4" className="w-full px-4 py-3 border border-gray-300 rounded-2xl" placeholder="Describe your services..." />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-semibold hover:bg-indigo-700 disabled:opacity-70"
          >
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </form>
      </div>
    </div>
  );
}