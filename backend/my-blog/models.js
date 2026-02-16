import { Schema, model } from "mongoose";

const PostSchema = new Schema({
  title: String,
  content: String,
  slug: String,
  isDraft: Boolean,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

export const Post = model("Post", PostSchema);

const UserSchema = new Schema({
  firstName: String,
  lastName: String,
  otherName: String,
  username: { type: String, required: true, unique: true },
  password: String,
  role: String,
  profileImage: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

export const User = model("User", UserSchema);
