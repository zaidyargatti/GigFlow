import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../utils/Axios";

const GigDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [gig, setGig] = useState(null);
  const [message, setMessage] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchGig = async () => {
    try {
      const res = await api.get(`/gigs?search=`);
      const foundGig = res.data.find((g) => g._id === id);
      setGig(foundGig || null);
    } catch {
      setError("Failed to load gig");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGig();
  }, [id]);

  const handleBidSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      await api.post("/bids/create", {
        gigId: id,
        message,
        price,
      });

      setSuccess("🎉 Your bid has been submitted successfully!");

      // Optional auto redirect after success
      setTimeout(() => {
        navigate("/gigs");
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit bid");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!gig) return <p className="p-6">Gig not found</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* Gig Info */}
      <div className="border p-6 rounded mb-6">
        <h1 className="text-3xl font-bold">{gig.title}</h1>
        <p className="text-gray-600 mt-2">{gig.description}</p>

        <div className="flex justify-between mt-4">
          <span className="font-semibold">₹{gig.budget}</span>
          <span className="text-sm text-gray-500">
            Posted by {gig.ownerId?.name}
          </span>
        </div>
      </div>

      {/* Bid Form */}
      <div className="border p-6 rounded">
        <h2 className="text-xl font-semibold mb-4">Place a Bid</h2>

        {/* Messages */}
        {error && (
          <div className="mb-3 p-2 bg-red-100 text-red-700 rounded">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-3 p-2 bg-green-100 text-green-700 rounded">
            {success}
          </div>
        )}

        <form onSubmit={handleBidSubmit}>
          <textarea
            placeholder="Your message"
            className="w-full p-2 border mb-3 rounded"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Your price"
            className="w-full p-2 border mb-3 rounded"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />

          <button
            disabled={submitting}
            className={`w-full p-2 text-white flex justify-center rounded
              ${submitting ? "bg-gray-500" : "bg-black"}`}
          >
            {submitting ? <Spinner /> : "Submit Bid"}
          </button>
        </form>
      </div>
    </div>
  );
};

const Spinner = () => (
  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
);

export default GigDetails;
