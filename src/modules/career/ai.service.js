import Groq from "groq-sdk";
import careerModel from "../../DB/models/career.model.js";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

export const getRecommendationService = async (req, res, next) => {
  try {
    const career = await careerModel.findOne({ userId: req.user._id });

    if (!career) {
      throw new Error("No skills found");
    }

    const prompt = `
User skills: ${career.skills.join(", ")}
User interests: ${career.interests.join(", ")}

Return ONLY JSON array.
Each item must contain:
- career
- reason (short)
- courses (array)

Example:
[
  {
    "career": "Frontend Developer",
    "reason": "You enjoy UI and design",
    "courses": ["HTML", "CSS", "JavaScript"]
  }
]
`;

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant", // ✅ موديل شغال
      messages: [{ role: "user", content: prompt }]
    });

    const text = response.choices[0].message.content;

    let parsed;

    try {
      parsed = JSON.parse(text);
    } catch {
      return res.json({ recommendation: text }); // fallback
    }

    res.json({
      recommendation: parsed
    });

  } catch (err) {
    next(err);
  }
};