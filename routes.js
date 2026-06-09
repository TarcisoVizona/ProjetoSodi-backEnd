import express from "express";
import sql from "./database.js";
import { CompararHash, CriarHash } from "./utils.js";
const routes = express.Router();

routes.get("/users", async (req, res) => {
  try {
    const users = await sql`SELECT * FROM users`;
    if (users) {
      return res.status(200).json(users);
    }
  } catch (error) {
    console.log("Mensagem de erro: " + error);
    return res.status(400);
  }
});

export default routes;
