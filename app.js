import { verifyKeyMiddleware } from "discord-interactions";
import express from  "express";
import { configDotenv } from "dotenv";
configDotenv();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(verifyKeyMiddleware(process.env.PUBLIC_KEY));
app.post("/interactions", async (req, res) =>
{

});

app.listen(PORT, () => { console.log(`Listening on port ${PORT}!`); })