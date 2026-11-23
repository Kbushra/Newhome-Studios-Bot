import { verifyKeyMiddleware } from "discord-interactions";
import express from  "express";
import { configDotenv } from "dotenv";
configDotenv();

const app = express();

app.post("/interactions", verifyKeyMiddleware(process.env.PUBLIC_KEY), async (req, res) =>
{

});

app.use((req, res) => { res.status(404).send("Endpoint not found..."); })

export default app;