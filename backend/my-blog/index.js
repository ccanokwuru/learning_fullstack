import express, { json, urlencoded } from "express";
import { connect } from "mongoose";
import { hash, genSalt, compare } from "bcryptjs";
import { z, ZodError } from "zod";
import { Post, User } from "./models.js";

import { slugify } from "./slugify.js";
import { testware, requestware, authware } from "./middlewares.js";
import { UserSchema } from "./schemas.js";
import pkg from "jsonwebtoken";
const { sign } = pkg;

const app = express();
const port = 3000;
const SALT_ROUNDS = 10;
const JWT_SECRET = "your_jwt_secret_key";

app.use(json());
app.use(urlencoded({ extended: true }));

app.get("/", requestware, (req, res) => {
  res.send("Hello World!");
});

app.get("/posts", async (req, res) => {
  const posts = await Post.find();
  return res.json({ posts });
});

app.post("/posts", async (req, res) => {
  const post = new Post({
    ...req.body,
    slug: slugify(req.body.title),
  });
  await post.save();
  return res.status(201).json({ post });
});

app.get("/posts/:id", async (req, res) => {
  const { id } = req.params;
  const post = await Post.findById(id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  return res.json({ post });
});

app.put("/posts/:id", async (req, res) => {
  const { id } = req.params;
  const data = req.body;
  const post = await Post.findByIdAndUpdate(id, data, { new: true });

  return res.json({ post });
});

app.delete("/posts/:id", async (req, res) => {
  const { id } = req.params;
  const data = req.body;
  const post = await Post.findByIdAndDelete(id);

  return res.json({ post });
});

// users
app.post("/register", async (req, res) => {
  const body = req.body;
  const data = UserSchema.parse(body);

  // if (error) {
  //   return res.status(400).json({
  //     message: "Validation error",
  //     errors: z.flattenError(error),
  //   });
  // }
  // const mainData = { ...data };
  // hash user password
  const salt = await genSalt(SALT_ROUNDS);
  data.password = await hash(data.password, salt);
  const user = new User(data);
  // console.log({ user, data });
  await user.save();
  user.password = undefined; // hide password in response
  return res.status(201).json({ user });
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  const isPasswordValid = await compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).json({ message: "Invalid password" });
  }

  // generate token
  const token = sign({ userId: user._id, role: user.role }, JWT_SECRET);
  user.password = undefined; // hide password in response
  return res.json({ user, token });
});

app.all("/logout", authware, (req, res) => {
  console.log("loggin out");
  return res.json({ user: res.user });
});

app.use((err, req, res, next) => {
  console.error(err instanceof ZodError);
  // console.error("Error:", err);

  // Handle Zod validation errors
  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: "Validation error",
      errors: z.treeifyError(err),
    });
  }

  // Handle JWT errors (common in auth)
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({
      success: false,
      message: "Invalid token",
      error: "Authentication failed",
    });
  }
  if (err.name === "TokenExpiredError") {
    return res.status(401).json({
      success: false,
      message: "Token expired",
      error: "Please login again",
    });
  }

  // Handle MongoDB duplicate key errors
  if (err.code === 11000 || err.code === 11001) {
    const field = Object.keys(err.keyPattern)[0];
    return res.status(409).json({
      success: false,
      message: "Duplicate entry",
      error: `${field} already exists`,
    });
  }

  // Handle Mongoose validation errors
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((error) => ({
      field: error.path,
      message: error.message,
    }));

    return res.status(400).json({
      success: false,
      message: "Validation error",
      errors,
    });
  }

  // Handle custom API errors (if you use a custom Error class)
  if (err.isOperational) {
    return res.status(err.statusCode || 500).json({
      success: false,
      message: err.message,
      ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    });
  }

  // Default error response
  const statusCode = err.statusCode || 500;
  const message =
    statusCode === 500
      ? process.env.NODE_ENV === "production"
        ? "Internal server error"
        : err.message
      : err.message;

  const response = {
    success: false,
    message,
  };

  // Include stack trace in development only
  if (process.env.NODE_ENV === "development") {
    response.stack = err.stack;
    response.error = err.message;
  }

  return res.status(statusCode).json(response);
});

app.listen(port, async () => {
  console.log(`Server is running on http://localhost:${port}`);
  await connect("mongodb://localhost:27017/my_blog").catch((err) =>
    console.error(err),
  );
  console.log("Connected to MongoDB");
});
