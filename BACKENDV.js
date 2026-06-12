const College = require("../models/College");

exports.predictColleges = async (req, res) => {
  try {
    const { rank, branch, category } = req.body;

    const colleges = await College.find({
      branch: branch,
      category: category,
      cutoff: { $gte: rank }
    }).sort({ cutoff: 1 });

    res.json({
      success: true,
      count: colleges.length,
      data: colleges
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};