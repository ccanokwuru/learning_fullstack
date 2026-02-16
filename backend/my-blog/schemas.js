import { z } from "zod";

export const UserSchema = z.object({
  firstName: z.string().min(2).max(100),
  lastName: z.string().min(2).max(100).optional().nullable(),
  otherName: z.string().optional(),
  username: z.string().min(3).max(100),
  password: z.string().min(6),

  role: z.enum(["admin", "editor", "user"]).default("user").optional(),
  profileImage: z.string().url().optional().nullable(),
  createdAt: z.date().default(new Date()).optional(),
  updatedAt: z.date().default(new Date()).optional(),
});

export const PostSchema = z.object({
  title: z.string().min(2).max(100),
  content: z.string().min(10),
  slug: z.string().min(2).max(100),
  isDraft: z.boolean().default(false),
  createdAt: z.date().default(new Date()).optional(),
  updatedAt: z.date().default(new Date()).optional(),
});
