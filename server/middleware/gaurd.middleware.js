

import jwt from "jsonwebtoken";

const expireSession = (res) => {
  res.cookie("accessToken", null, {
    maxAge: 0,
    httpOnly: true,
  });
  return res.status(401).json({ message: "Unauthorized!" });
};

export const UserGuard = (req, res, next) => {
  try {
    const { accessToken } = req.cookies;
    if (!accessToken) return expireSession(res);

    const user = jwt.verify(accessToken, process.env.JWT_SECRET);
    if (user.role !== "user") return expireSession(res);

    req.user = user;
    next();
  } catch (err) {
    console.log(err);
    return expireSession(res);
  }
};

export const AdminGuard = (req, res, next) => {
  try {
    const { accessToken } = req.cookies;
   
    if (!accessToken) return expireSession(res);

    const user = jwt.verify(accessToken, process.env.JWT_SECRET);
    
    if (user.role !== "admin") return expireSession(res);

    req.user = user;
    console.log("Success..")
    next();
  } catch (err) {
    console.log(err);
    return expireSession(res);
  }
};

export const AdminUserGuard = (req, res, next) => {
  try {
    console.log(req);
    const { accessToken } = req.cookies;
    if (!accessToken) return expireSession(res);

    const user = jwt.verify(accessToken, process.env.JWT_SECRET);
    if (user.role !== "admin" && user.role !== "user")
      return expireSession(res);

    req.user = user;
    next();
  } catch (err) {
    console.log(err);
    return expireSession(res);
  }
};
