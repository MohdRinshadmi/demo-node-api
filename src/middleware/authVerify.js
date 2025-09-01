import jwt from "jsonwebtoken";
import responseHandler from "../utils/responseHandler.js";
import User from "../models/user.model.js";

const authVerify = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    } else if (req.cookies && req.cookies.authToken) {
      token = req.cookies.authToken;
    }

    if (!token) {
      return responseHandler(res, 401, "Unauthorized access, token missing", null);
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId); // <-- await added

    if (!user) {
      return responseHandler(res, 404, "User not found", null);
    }

    req.user = user;
    next();
  } catch (error) {
    return responseHandler(res, 401, "Unauthorized access, invalid token", null);
  }
};

export default authVerify;
