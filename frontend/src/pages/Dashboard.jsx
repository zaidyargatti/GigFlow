import { useEffect, useState } from "react";
import api from "../utils/Axios";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [gigs, setGigs] = useState([]);
  const [selectedGig, setSelectedGig] = useState(null);
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // 🔹 Fetch logged-in user
  const fetchMe = async () => {
    const res = await api.get("/auth/me");
    return res.data.user;
  };

  // 🔹 Fetch ONLY gigs created by logged-in user
  const fetchMyGigs = async (userId) => {
    const res = await api.get("/gigs");
    const myGigs = res.data.filter(
      (gig) => gig.ownerId?._id === userId
    );
    setGigs(myGigs);
  };

  const fetchBids = async (gigId) => {
    try {
      setMessage("");
      setActionLoading(true);
      const res = await api.get(`/bids/${gigId}`);
      setBids(res.data);
      setSelectedGig(gigId);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load bids");
    } finally {
      setActionLoading(false);
    }
  };

  const handleHire = async (bidId) => {
    try {
      setActionLoading(true);
      setMessage("");
      await api.patch(`/bids/${bidId}/hire`);
      setMessage("Freelancer hired successfully ✅");
      fetchBids(selectedGig);
      fetchMyGigs(user.id);
    } catch (err) {
      setError(err.response?.data?.message || "Hiring failed");
    } finally {
      setActionLoading(false);
    }
  };

  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true);
        const me = await fetchMe();
        setUser(me);
        await fetchMyGigs(me.id);
      } catch (err) {
        setError("Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  const capitalizeWords = (str) =>
    str
      .split(" ")
      .map((w) => w[0].toUpperCase() + w.slice(1))
      .join(" ");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Dashboard</h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}
      {message && <p className="text-green-600 mb-4">{message}</p>}

      {/* My Gigs */}
      {gigs.length === 0 ? (
        <p className="text-gray-500">You haven’t created any gigs yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {gigs.map((gig) => (
            <div key={gig._id} className="border p-4 rounded">
              <h2 className="font-semibold text-lg">{gig.title}</h2>

              <p className="text-sm text-gray-600 mb-2">
                Status:{" "}
                <span
                  className={
                    gig.status === "assigned"
                      ? "text-green-600"
                      : "text-yellow-600"
                  }
                >
                  {capitalizeWords(gig.status)}
                </span>
              </p>

              <button
                onClick={() => fetchBids(gig._id)}
                disabled={actionLoading}
                className="px-3 py-1 bg-black text-white text-sm rounded"
              >
                View Bids
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Bids */}
      {bids.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold mb-4">Bids</h2>

          <div className="space-y-3">
            {bids.map((bid) => (
              <div
                key={bid._id}
                className="border p-4 rounded flex justify-between items-center"
              >
                <div>
                  <p className="font-medium">{bid.freelancerId?.name}</p>
                  <p className="text-sm text-gray-600">{bid.message}</p>
                  <p className="font-semibold">₹{bid.price}</p>
                  <p className="text-sm">
                    Status:{" "}
                    <span
                      className={
                        bid.status === "hired"
                          ? "text-green-600"
                          : bid.status === "rejected"
                          ? "text-red-600"
                          : "text-yellow-600"
                      }
                    >
                      {capitalizeWords(bid.status)}
                    </span>
                  </p>
                </div>

                {bid.status === "pending" && (
                  <button
                    disabled={actionLoading}
                    onClick={() => handleHire(bid._id)}
                    className="px-4 py-2 bg-green-600 text-white rounded"
                  >
                    Hire
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const Spinner = () => (
  <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
);

export default Dashboard;
