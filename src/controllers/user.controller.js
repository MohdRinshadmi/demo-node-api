import User from "../models/user.model.js";
import { successMessage } from "../utils/response.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res, next) => {
  try {
    const payload = req.body;
    console.log("registerUser params:", { body: req.body });
    if (payload.password !== payload.confirmPassword) {
      throw { code: 1000 };
    }

    const doesEmailExists = await User.findOne({
      email: payload.email,
    });

    if (doesEmailExists) {
      throw { code: 1001 };
    }

    const doesUsernameExists = await User.findOne({
      username: payload.username,
    });

    if (doesUsernameExists) {
      throw { code: 1002 };
    }

    await User.create({
      name: payload.name,
      username: payload.username,
      email: payload.email,
      password: payload.password,
      gender: payload.gender,
      phone: payload.phone,
    });
    const response = await successMessage({
      data: { message: "User registered successfully" },
    });
  } catch (error) {
    console.log("Error from registerUser controller", error);
    return next(error);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const payload = req.body;
    console.log("loginUser params:", { body: req.body });

    const user = await User.findOne({ username: payload.username });
    if (!user) {
      throw { code: 1003 };
    }

    const isMatch = await bcrypt.compare(payload.password, user.password);
    console.log("loginUser password match:", { isMatch });
    console.log("username password", payload.username, payload.password);

    if (!isMatch) {
      throw { code: 1004 };
    }

    const accessToken = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    const response = await successMessage({
      data: { message: "Login successful", accessToken },
    });

    return res.status(200).json(response.data);
  } catch (error) {
    console.log("Error from loginUser controller", error);
    return next(error);
  }
};

export const dashboard = async (req, res, next) => {
  try {
    console.log("dashboard params:", { user: req.user });
    const response = await successMessage({
      data: { message: "Dashboard data" },
    });
    return res.status(200).json(response.data);
  } catch (error) {
    console.log("Error from dashboard controller", error);
    return next(error);
  }
};

export const editProfile = async (req, res, next) => {
  try {
    const payload = req.body;
    console.log("editProfile params:", { body: req.body, user: req.user });
    // Logic to update user profile
    const user = await User.findById(req.user.id);
    if (!user) {
      throw { code: 1005 };
    }

    user.name = payload.name || user.name;
    user.email = payload.email || user.email;
    user.phone = payload.phone || user.phone;

    await user.save();

    const response = await successMessage({
      data: { message: "Profile updated successfully" },
    });
    return res.status(200).json(response.data);
  } catch (error) {
    console.log("Error from editProfile controller", error);
    return next(error);
  }
};
