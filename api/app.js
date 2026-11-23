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

app.post("/interactions", verifyKeyMiddleware(process.env.PUBLIC_KEY), async (req, res) =>
{
    const { type, data } = req.body;
    if (type == InteractionType.PING)
        { res.send({ type: InteractionResponseType.PONG }); return; }

    if (type == InteractionType.APPLICATION_COMMAND)
    {
        const command = data.name;
        if (command == "test")
        {
            res.send
            ({
                type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
                data: { content: "Hello world!" }
            });
        }
        else if (command == "test2")
        {
            res.send
            ({
                type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
                data: { content: "Hello world 2!" }
            });
        }
        else
        {
            res.send
            ({
                type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
                data: { content: "uhhh" }
            });
        }
        return;
    }

    res.status(400).send("Request data not supported.");
});

app.use((req, res) => { res.status(404).send("Endpoint not found..."); })

export default app;