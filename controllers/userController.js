import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import { LoginSchema, SignupSchema } from "../utils/zodTypes.js";
import { generateToken } from "../utils/generateToken.js";

export const signupUser = async (req, res) => {
  try {
    const parsedData = SignupSchema.safeParse(req.body);

    if (!parsedData.success) {
      res.status(400).json({
        message: "Invalid inputs",
      });
      return;
    }

    const { username, email, password } = parsedData.data;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      res.status(400).json({
        message: "User already available",
      });
      return;
    }

    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      username,
      email,
      password: hashPassword,
    });

    const token = generateToken(res, newUser._id);

    res.status(201).json({
      message: "signup successful",
      _id: newUser._id,
      username: newUser.username,
      email: newUser.email,
      token,
    });
  } catch (error) {
    console.error("Signup user Error :", error);

    res.status(500).json({
      message: "signup unsuccessful",
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const parsedData = LoginSchema.safeParse(req.body);

    if (!parsedData.success) {
      res.status(400).json({
        message: "Invalid inputs",
      });
      return;
    }

    const { email, password } = parsedData.data;

    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      res.status(404).json({
        message: "User not found",
      });
      return;
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.password
    );

    if (!isPasswordValid) {
      res.status(404).json({
        message: "Invalid Password",
      });
      return;
    }

    const token = generateToken(res, existingUser._id);

    res.status(200).json({
      message: "login successful",
      _id: existingUser._id,
      email: existingUser.email,
      token,
    });
  } catch (error) {
    console.error("login user Error :", error);

    res.status(500).json({
      message: "login unsuccessful",
    });
  }
};


export const logoutUser = async ( req, res )=> {
    try {
        res.cookie("jwt", "", {
            httpOnly: true,
            expires: new Date(0)
        })
    
        res.status(200).json({
            message: "logout successful"
        })
    } catch (error) {
        console.error("logout user Error :", error);

        res.status(500).json({
        message: "logout unsuccessful",
        });
    }
}


export const me = async (req, res) => {
    try {
        const id = req.user;

        const user = await User.findById(id).select("-password")
    
        res.status(200).json({
            message: "me successful",
            user,
        })
    } catch (error) {
        console.error("me Error :", error);

        res.status(500).json({
        message: "me unsuccessful",
        });
    }
}
