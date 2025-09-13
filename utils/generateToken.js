import jwt from "jsonwebtoken";

export const generateToken = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "1H"});

  res.cookie("jwt", token, {
    httpOnly: true,
    secure: false,
    sameSite: "none",
    maxAge: 60 * 60 * 1000 // 1 Hour
  })

  return token;
};

