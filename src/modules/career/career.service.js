import careerModel from "../../DB/models/career.model.js";

export const saveCareerData = async (req, res, next) => {
  try {
    const { skills, interests } = req.body;

    const data = await careerModel.findOneAndUpdate(
      { userId: req.user._id },
      { skills, interests },
      { new: true, upsert: true }
    );

    res.json({ message: "Saved", data });

  } catch (err) {
    next(err);
  }
};