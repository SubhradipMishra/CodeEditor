import jwt from "jsonwebtoken";

// Helper to expire session
const expireSession = (res) => {
  res.cookie("accessToken", null, {
    maxAge: 0,
    httpOnly: true,
    secure: true,       // HTTPS required
    sameSite: "none",   // allow cross-origin
  });
  return res.status(401).json({ message: "Unauthorized!" });
};

// Guard for regular users
export const UserGuard = (req, res, next) => {
  try {
    const token = req.cookies.accessToken;
    if (!token) return expireSession(res);

    const user = jwt.verify(token, process.env.JWT_SECRET);
    if (user.role !== "user") return expireSession(res);

    req.user = user;
    next();
  } catch (err) {
    console.log(err);
    return expireSession(res);
  }
};

// Guard for admins
export const AdminGuard = (req, res, next) => {
  try {
    const token = req.cookies.accessToken;
    if (!token) return expireSession(res);

    const user = jwt.verify(token, process.env.JWT_SECRET);
    if (user.role !== "admin") return expireSession(res);

    req.user = user;
    next();
  } catch (err) {
    console.log(err);
    return expireSession(res);
  }
};

// Guard for both admin and user
export const AdminUserGuard = (req, res, next) => {
  try {
    const token = req.cookies.accessToken;
    if (!token) return expireSession(res);

    const user = jwt.verify(token, process.env.JWT_SECRET);
    if (user.role !== "admin" && user.role !== "user") return expireSession(res);

    req.user = user;
    next();
  } catch (err) {
    console.log(err);
    return expireSession(res);
  }
};
