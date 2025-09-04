import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const SECRET_API = "nodjfosefeklfe";

export const UserRegister = async (req, res) => {
  try {
    const { name, email, password, img } = req.body;
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(409).send("Email already exist");
    }
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);
    const newuser = await User.create({
      name,
      email,
      password: hashPassword,
      img,
    });
    res.status(200).send("Register Successfully");
  } catch (error) {
    res.status(404).send("Something went wrong");
  }
};

export const UserLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(409).send("User does not exist");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(409).send("Credentials are incorrect");
    }

    const token = jwt.sign({ id: user._id }, process.env.SECRET_API, {
      expiresIn: "1d",
    });
    res.status(200).send("Login Successfully");
  } catch (error) {
    res.status(404).send("Something went wrong");
  }
};
