// require User Model
const User = require("../models/User");
// require Note Model
const Note = require("../models/Note");

// create controller Function
const getProfileController = async (req, res, next) => {
  try {
    // Get Id From Token
    const userId = req.user;
    // Check User DB => user (username, email , profile image)
    const user = await User.findById(userId).select("-password");
    if (!user)
      return res
        .status(404)
        .json({ msg: "User Not Found Please Register First" });
    // get count all notes
    const totalNotes = await Note.countDocuments({ user: userId });
    // get count notes => completed
    const completedNotes = await Note.countDocuments({
      user: userId,
      isCompleted: true,
    });
    // get count notes => pending (false)
    const pendingNotes = await Note.countDocuments({
      user: userId,
      isCompleted: false,
    });
    // response
    res.status(200).json({
      user: {
        username: user.username,
        email: user.email,
        profileImage: user.profileImage,
      },
      stats: {
        total: totalNotes,
        completed: completedNotes,
        pending: pendingNotes,
      },
    });
  } catch (error) {
    next(error);
  }
};
// export
module.exports = getProfileController;
