import { useEffect, useState } from "react";
import api from "../utils/Axios";

const MyBids = () => {
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMyBids = async () => {
      try {
        const res = await api.get("/bids/my");
        setBids(res.data);
      } catch (err) {
        setError("Failed to load your bids");
      } finally {
        setLoading(false);
      }
    };

    fetchMyBids();
  }, []);

  const getStatusMessage = (status) => {
    if (status === "hired") {
      return {
        text: "🎉 You are selected for this gig!",
        color: "text-green-600",
      };
    }

    if (status === "rejected") {
      return {
        text: "❌ You are rejected for this gig",
        color: "text-red-600",
      };
    }

    return {
      text: "⏳ Your bid is under review",
      color: "text-yellow-600",
    };
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Applications</h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {bids.length === 0 ? (
        <p className="text-gray-500">You haven’t applied to any gigs yet.</p>
      ) : (
        <div className="space-y-4">
          {bids.map((bid) => {
            const statusInfo = getStatusMessage(bid.status);

            return (
              <div
                key={bid._id}
                className="border p-4 rounded"
              >
                <h2 className="text-lg font-semibold">
                  {bid.gigId?.title}
                </h2>

                <p className="text-sm text-gray-600">
                  Budget: ₹{bid.gigId?.budget}
                </p>

                <p className="mt-2 font-medium">
                  Your Bid: ₹{bid.price}
                </p>

                <p className={`mt-2 font-semibold ${statusInfo.color}`}>
                  {statusInfo.text}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

const Spinner = () => (
  <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
);

export default MyBids;
