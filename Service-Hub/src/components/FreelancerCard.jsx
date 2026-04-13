import { Link } from 'react-router-dom';

export default function FreelancerCard({ freelancer }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-semibold text-xl text-gray-900">{freelancer.full_name}</h3>
            <p className="text-indigo-600 font-medium">{freelancer.category}</p>
          </div>
          {freelancer.is_verified && (
            <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-medium">
              ✓ Verified
            </span>
          )}
        </div>

        <p className="text-gray-600 text-sm line-clamp-3 mb-4">
          {freelancer.bio || "No bio provided yet."}
        </p>

        <div className="flex items-center gap-2 text-sm text-gray-500 mb-5">
          📍 {freelancer.location}
        </div>

        <Link
          to={`/freelancer/${freelancer.id}`}
          className="block w-full text-center bg-gray-900 text-white py-3 rounded-xl hover:bg-black transition-colors"
        >
          View Profile
        </Link>
      </div>
    </div>
  );
}