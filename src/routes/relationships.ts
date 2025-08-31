import express, { Router } from "express";
import { validateCredentials } from "../middlewares/credentials";

const router: Router = Router();
router.use(express.json());

router.post("/invite", login);

export default router;
