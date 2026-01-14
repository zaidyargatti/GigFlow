import Gig from "../models/Gig.js";
export const createGig = async (req, res) => {
  try {
    const { title, description, budget } = req.body;

    if (!title || !description || !budget) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const gig = await Gig.create({
      title,
      description,
      budget,
      ownerId: req.user.id,
    });

    res.status(201).json({
      message: "Gig created successfully",
      gig,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getGigs = async (req, res) => {
  try {
    const { search } = req.query;

    const query = {
      status: "open",
      ...(search && {
        title: { $regex: search, $options: "i" },
      }),
    };

    const gigs = await Gig.find(query)
      .sort({ createdAt: -1 })
      .populate("ownerId", "name email");

    res.json(gigs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
