import jwt from "jsonwebtoken";

const generateTokenAndSetCookies = (userid, res) => {
    const token = jwt.sign({ userid }, process.env.JWT_SECRET, {
        expiresIn: "15d",
    })

    res.cookie("jwt", token, {
        maxAge: 15 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: "strict",
        Secure : process.env.NODE_ENV !== "development"
    })
}

export default generateTokenAndSetCookies;