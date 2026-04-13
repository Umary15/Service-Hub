import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';

export default function FreelancerProfile() {
  const { id } = useParams();
  const [freelancer, setFreelancer] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [userRating, setUserRating] = useState(0);
  const [reviewerName, setReviewerName] = useState('');
  const [comment, setComment] = useState('');

  useEffect(() => {
    fetchData();
  }, [id]);

  async function fetchData() {
    setLoading(true);

    const { data: freelancerData } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', id)
      .single();

    setFreelancer(freelancerData);

    const { data: ratingsData } = await supabase
      .from('ratings')
      .select('*')
      .eq('freelancer_id', id)
      .order('created_at', { ascending: false });

    setRatings(ratingsData || []);
    setLoading(false);
  }

  async function submitRating(e) {
    e.preventDefault();
    if (userRating === 0) return alert("Please select a rating");

    setSubmitting(true);

    const { error } = await supabase.from('ratings').insert({
      freelancer_id: id,
      rating: userRating,
      reviewer_name: reviewerName || 'Anonymous',
      comment: comment || null,
    });

    if (error) alert(error.message);
    else {
      alert("✅ Review submitted successfully!");
      setUserRating(0);
      setReviewerName('');
      setComment('');
      fetchData();
    }
    setSubmitting(false);
  }

  if (loading) return <div className="text-center py-32">Loading profile...</div>;
  if (!freelancer) return <div className="text-center py-32">Profile not found</div>;

  const whatsappUrl = freelancer.whatsapp_link || 
    `https://wa.me/${freelancer.phone_number?.replace(/\D/g, '')}?text=Hi%20${encodeURIComponent(freelancer.full_name)}`;

  const avgRating = freelancer.rating || 0;

return (
  <div className="bg-gray-100 min-h-screen py-10 px-4">
    <div className="max-w-4xl mx-auto">
      
      <Link 
        to="/browse" 
        className="text-indigo-600 hover:underline mb-6 inline-block"
      >
        ← Back to Browse
      </Link>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">

        {/* HERO */}
        <div className="h-44 bg-gradient-to-r from-indigo-600 to-purple-600" />

        {/* PROFILE HEADER */}
        <div className="flex flex-col items-center -mt-16 px-6">

          <div className="w-32 h-32 bg-white rounded-3xl shadow-lg flex items-center justify-center text-6xl border-4 border-white">
            👤
          </div>

          <h1 className="mt-4 text-2xl font-bold text-gray-900">
            {freelancer.full_name}
          </h1>

          <p className="text-indigo-600 font-medium">
            {freelancer.category}
          </p>

        </div>

        {/* CONTENT */}
        <div className="pt-10 px-6 md:px-10 pb-12">

          {/* INFO BAR */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10">

            <div className="flex items-center gap-2">
              <span className="text-2xl text-yellow-400">★</span>
              <span className="text-xl font-semibold text-gray-800">
                {avgRating ? avgRating.toFixed(1) : '—'}
              </span>
              {ratings.length > 0 && (
                <span className="text-gray-500 text-sm">
                  ({ratings.length} reviews)
                </span>
              )}
            </div>

            <p className="text-gray-600 flex items-center gap-2 text-sm">
              📍 {freelancer.location}
            </p>
          </div>

          {/* ABOUT */}
          <div className="mb-10">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">
              About Me
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {freelancer.bio || "No bio provided yet."}
            </p>
          </div>

          {/* WHATSAPP BUTTON */}
          <a
            href={whatsappUrl}
            target="_blank"
            className="block w-full bg-green-600 hover:bg-green-700 text-white py-4 text-center rounded-xl font-semibold transition"
          >
            💬 Chat on WhatsApp
          </a>

          {/* RATING FORM */}
          <div className="mt-14 bg-gray-50 rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-6 text-center text-gray-800">
              Rate this Service Provider
            </h3>

            <form onSubmit={submitRating}>
              
              <div className="flex justify-center gap-3 text-4xl mb-6">
                {[1,2,3,4,5].map(n => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setUserRating(n)}
                    className={`transition ${
                      userRating >= n 
                        ? 'text-yellow-400 scale-110' 
                        : 'text-gray-300'
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>

              <input
                type="text"
                placeholder="Your name"
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <textarea
                placeholder="Write a short review..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows="4"
                className="w-full px-4 py-3 rounded-xl border mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <button
                type="submit"
                disabled={submitting || userRating === 0}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white rounded-xl font-semibold"
              >
                Submit Review
              </button>
            </form>
          </div>

          {/* REVIEWS */}
          {ratings.length > 0 && (
            <div className="mt-14">
              <h3 className="text-xl font-semibold mb-6 text-gray-800">
                Client Reviews
              </h3>

              <div className="space-y-6">
                {ratings.map((r, i) => (
                  <div 
                    key={i} 
                    className="bg-white border rounded-xl p-5 shadow-sm"
                  >
                    <div className="flex justify-between items-center">
                      <p className="font-medium text-gray-800">
                        {r.reviewer_name}
                      </p>
                      <p className="text-yellow-400">
                        {'★'.repeat(r.rating)}
                      </p>
                    </div>

                    {r.comment && (
                      <p className="mt-3 text-gray-600">
                        {r.comment}
                      </p>
                    )}

                    <p className="text-xs text-gray-400 mt-2">
                      {new Date(r.created_at).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  </div>
);
}