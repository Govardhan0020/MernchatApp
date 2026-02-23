import User from "../models/user.model.js";

export const getUsersForSideBar = async (req, res) => {
    try {
        let loggedInUserId = req.User._id;

        const filteredUsers = await User.find({ _id: { $ne: loggedInUserId } }).select("-password")

        res.status(200).json(filteredUsers)

    } catch (error) {
        console.log("Error in user controller ", error.message)
        res.statud(500).json({ error: " internal server error... " })
    }

}