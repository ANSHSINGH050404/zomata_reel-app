const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");

const foodPartnerModel = require("../models/foodPartner.model");

async function registerUser(req, res) {
  try {
    const { fullname, email, password } = req.body;

    // 1. Check if user already exists
    const isUserAlreadyExist = await userModel.findOne({ email });
    if (isUserAlreadyExist) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // 2. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Create user
    const user = await userModel.create({
      fullname,
      email,
      password: hashedPassword,
    });

    // 4. Generate JWT token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" } // optional: expire in 7 days
    );

    // 5. Set cookie
    res.cookie("token", token, {
      httpOnly: true, // JS can't access cookie
      secure: process.env.NODE_ENV === "production", // only https in prod
      sameSite: "strict",
    });

    // 6. Respond
    res.status(201).json({
      message: "User registered successfully",
      user: {
        _id: user._id,
        email: user.email,
        fullname: user.fullname,
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

async function loginUser(req, res) {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email });

  if (!user) {
    res.status(401).json({
      message: "Invalid user and passwrd",
    });
  }

  const matchPassword = await bcrypt.compare(password, user.password);

  if (!matchPassword) {
    res.status(401).json({
      message: "Invalid user and passwrd",
    });
  }

  // 4. Generate JWT token
  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" } // optional: expire in 7 days
  );

  // 5. Set cookie
  res.cookie("token", token, {
    httpOnly: true, // JS can't access cookie
    secure: process.env.NODE_ENV === "production", // only https in prod
    sameSite: "strict",
  });

  // 6. Respond
  res.status(201).json({
    message: "User login successfully",
    user: {
      _id: user._id,
      email: user.email,
      fullname: user.fullname,
    },
  });
}

async function logoutUser(req, res) {
  res.clearCookie("token");
  res.status(201).json({
    message: "User Logout successfully",
  });
}


async function foodPartnerRegisterUser(req, res) {
  try {
     const { name, email, password, phone, address, contactName } = req.body;

    // 1. Check if user already exists
    const isUserAlreadyExist = await foodPartnerModel.findOne({ email });
    if (isUserAlreadyExist) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // 2. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Create user
    const FoodPartner = await foodPartnerModel.create({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
      contactName
    });

    // 4. Generate JWT token
    const token = jwt.sign(
      { id: FoodPartner._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" } // optional: expire in 7 days
    );

    // 5. Set cookie
    res.cookie("token", token, {
      httpOnly: true, // JS can't access cookie
      secure: process.env.NODE_ENV === "production", // only https in prod
      sameSite: "strict",
    });

    // 6. Respond
    res.status(201).json({
      message: "User registered successfully",
      user: {
        _id: FoodPartner._id,
        email: FoodPartner.email,
        name: FoodPartner.name,
        phone:FoodPartner.phone,
        address:FoodPartner.address,
        contactName:FoodPartner.contactName
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}


async function foodPartnerLoginUser(req, res) {
  try {
    const { email, password } = req.body;

    // 1. Find food partner by email
    const foodPartner = await foodPartnerModel.findOne({ email });

    if (!foodPartner) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // 2. Check password
    const matchPassword = await bcrypt.compare(password, foodPartner.password);

    if (!matchPassword) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // 3. Generate JWT token
    const token = jwt.sign(
      { id: foodPartner._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" } // optional
    );

    // 4. Set cookie
    res.cookie("token", token, {
      httpOnly: true, // prevents XSS attacks
      secure: process.env.NODE_ENV === "production", // HTTPS only in prod
      sameSite: "strict",
    });

    // 5. Send response
    return res.status(200).json({
      message: "Login successful",
      user: {
        _id: foodPartner._id,
        email: foodPartner.email,
        name: foodPartner.name,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      message: "Something went wrong during login",
    });
  }
}




async function foodPartnerLogoutUser(req, res) {
  res.clearCookie("token");
  res.status(201).json({
    message: "User Logout successfully",
  });
}

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  foodPartnerRegisterUser,
  foodPartnerLoginUser,
  foodPartnerLogoutUser,
};
