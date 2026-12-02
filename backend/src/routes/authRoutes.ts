import { Router } from "express";
import argon2 from "argon2";
import { parseSignup } from "../guards.js";
import { createUser } from "../store.js";

const router = Router();

router.post("/signup", async (req, res) => {
  const data = parseSignup(req.body);
  if (!data) return res.status(400).json({ error: "invalid email or password" });

  const hash = await argon2.hash(data.password);
  const user = await createUser(data.email, hash);
  if (!user) return res.status(409).json({ error: "email already in use" });

  res.status(201).json(user);
});

export default router;