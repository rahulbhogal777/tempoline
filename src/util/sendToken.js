import jwt from "jsonwebtoken";

export const sendToekn = (user, res, statusCode) => {
  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_KEY,{
    expiresIn: process.env.JWT_EXPIRESIN,}
  );
  const cookieOption = {
    expires: new Date(
      Date.now() + process.env.COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000,
    ),
    httpOnly: true,
  };
  res
    .status(statusCode)
    .cookie("token", token, cookieOption)
    .json({ success: true, user, token });
};
