import { readAccessToken } from "../utils/auth.util.js";

export function authenticate(req, res, next) {
  const accessToken = req.headers.authorization?.split(" ")[1];

  if (!accessToken) {
    return res.status(401).json({
      message: "Access token is missing",
    });
  }

  try {
    const decoded = readAccessToken(accessToken);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid access token",
    });
  }
}

export function authenticateSeller(req, res, next) {
  if (req.user.role !== "seller") {
    return res.status(403).json({
      message: "User is not authorized to perform this action",
    });
  }

  next();
}
