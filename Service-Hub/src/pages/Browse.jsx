import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import FreelancerCard from '../components/FreelancerCard';

export default function Browse() {
  const [freelancers, setFreelancers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const categories = ['All', 'Laundry', 'Delivery', 'Tech Help', 'Food', 'Cleaning', 'Photography', 'Graphic Design', 'Others'];

  useEffect(() => {
    fetchFreelancers();
  }, []);

  async function fetchFreelancers() {
    setLoading(true);
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) console.error(error);
    else setFreelancers(data || []);
    setLoading(false);
  }

  const filteredFreelancers = freelancers
    .filter(f => {
      const matchesSearch = 
        f.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.bio?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.location?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = categoryFilter === 'All' || f.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Find Local Service Providers</h1>
        <p className="text-gray-600">Real people. Direct contact. No stress.</p>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by name, service or location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-indigo-500 text-lg"
        />
      </div>

      {/* Category Filters */}
      <div className="flex gap-2 flex-wrap mb-8">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all
              ${categoryFilter === cat 
                ? 'bg-indigo-600 text-white shadow' 
                : 'bg-white border border-gray-300 hover:border-gray-400'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-center py-20 text-gray-500">Loading freelancers...</p>
      ) : filteredFreelancers.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-gray-500">No freelancers found matching your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFreelancers.map(freelancer => (
            <FreelancerCard key={freelancer.id} freelancer={freelancer} />
          ))}
        </div>
      )}
    </div>
  );
}