import
{
    InteractionType,
    InteractionResponseType,
    verifyKeyMiddleware
} from "discord-interactions";
import express from  "express";
import { configDotenv } from "dotenv";
configDotenv();

const app = express();

app.use(express.json());
app.post("/interactions", verifyKeyMiddleware(process.env.PUBLIC_KEY), async (req, res) =>
{
    const { type } = req.body;
    if (type == InteractionType.PING)
        { res.send({ type: InteractionResponseType.PONG }); return; }

    if (type == InteractionType.APPLICATION_COMMAND)
    {
        res.send({ type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE, data: "Hello world!" });
        return;
    }

    res.status(400).send("Request data not supported.");
});

app.use((req, res) => { res.status(404).send("Endpoint not found..."); })

export default app;