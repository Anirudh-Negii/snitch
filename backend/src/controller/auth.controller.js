import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";

export async function register(req, res) {
  const { email, name, password } = req.body;

  const isUserExist = await userModel.findOne({ email });
  if (isUserExist) {
    return res.status(400).json({
      message: "User already exists",
      errors: [
        {
          field: "email",
          message: "User already exists with this email",
        },
      ],
    });
  }

  const user = new userModel.create({
    email,
    name,
    passwordHash: await bcrypt.hash(password, 12),
  });

  return res.status(201).json({
    message: "User registered successfully",
    user: {
      id: user._id,
      email: user.email,
      name: user.name,
    },
  });
}
