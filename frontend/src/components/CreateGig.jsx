import { useState } from "react";
import api from "../utils/Axios";
import { MdClose } from "react-icons/md";

const CreateGig = ({ onClose, onCreated }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    budget: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/gigs/create", formData);
      onCreated(); // refresh gigs list
      onClose();   // close modal
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create gig");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-md p-6 rounded relative"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          <MdClose size={22} />
        </button>

        <h2 className="text-2xl font-bold mb-4">Create a Gig</h2>

        {error && <p className="text-red-500 mb-3">{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Gig Title"
            className="w-full mb-3 p-2 border rounded"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Gig Description"
            className="w-full mb-3 p-2 border rounded"
            rows={4}
            value={formData.description}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="budget"
            placeholder="Budget (₹)"
            className="w-full mb-4 p-2 border rounded"
            value={formData.budget}
            onChange={handleChange}
            required
          />

          <button
            disabled={loading}
            className={`w-full p-2 text-white rounded ${
              loading ? "bg-gray-500" : "bg-black"
            }`}
          >
            {loading ? "Creating..." : "Create Gig"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateGig;
