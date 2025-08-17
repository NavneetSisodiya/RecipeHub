import jwt from "jsonwebtoken";

export const protect = (req, _res, next) => {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;

    if (!token) {
      const err = new Error("Not authorized, no token");
      err.statusCode = 401;
      throw err;
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; 
    next();
  } catch (err) {
    err.statusCode = err.statusCode || 401;
    next(err);
  }
};
