import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../utils/Axios";
import { MdDashboard, MdAdd,MdLogout } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import CreateGig from "../components/CreateGig";
const Gigs = () => {
  const [gigs, setGigs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showCreateGig, setShowCreateGig] = useState(false);

  const fetchGigs = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/gigs?search=${search}`);
      setGigs(res.data);
    } catch (err) {
      setError("Failed to load gigs");
    } finally {
      setLoading(false);
    }
  };
  const navigate = useNavigate()
const handleLogout = async () =>{
  try {
     await api.post('/auth/logout')
     navigate('/login')
  } catch (error) {
    setError('Failed to Logout')
  }
}
  useEffect(() => {
    fetchGigs();
  }, [search]);

  return (
    <div className="min-h-screen p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Open Gigs</h1>

        <div className="flex items-center gap-3">
          {/* Create Gig */}
          <button
            onClick={() => setShowCreateGig(true)}
            className="p-2 border rounded hover:bg-gray-100"
            title="Create Gig"
          >
            <MdAdd size={22} />
          </button>

          {/* My Applications */}
          <Link
            to="/my-bids"
            className="flex items-center gap-2 px-3 py-2 border rounded hover:bg-gray-100"
          >
            <span className="text-sm font-medium">My Applications</span>
          </Link>

          {/* Dashboard */}
          <Link
            to="/dashboard"
            className="p-2 border rounded hover:bg-gray-100"
            title="Dashboard"
          >
            <MdDashboard size={22} />
          </Link>
          <button 
          onClick={handleLogout}
          className="p-2 border rounded hover:bg-red-50 text-red-600"
          title="Logout">
            
            <MdLogout size={22} />
          </button>
        </div>
      </div>


      {/* Search */}
      <input
        type="text"
        placeholder="Search gigs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-6 p-2 border rounded"
      />

      {/* States */}
      {loading && <p>Loading gigs...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && gigs.length === 0 && (
        <p className="text-gray-500">No gigs found</p>
      )}

      {/* Gig List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {gigs.map((gig) => (
          <Link
            key={gig._id}
            to={`/gigs/${gig._id}`}
            className="border p-4 rounded hover:shadow"
          >
            <h2 className="text-xl font-semibold">{gig.title}</h2>
            <p className="text-gray-600 mt-1 line-clamp-2">
              {gig.description}
            </p>
            <div className="flex justify-between mt-3">
              <span className="font-medium">₹{gig.budget}</span>
              <span className="text-sm text-gray-500">
                {gig.ownerId?.name}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* ✅ CREATE GIG MODAL */}
      {showCreateGig && (
        <CreateGig
          onClose={() => setShowCreateGig(false)}
          onCreated={fetchGigs}
        />
      )}
    </div>
  );
};

export default Gigs;
