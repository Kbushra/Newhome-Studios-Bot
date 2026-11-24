import
{
    InteractionType,
    InteractionResponseType,
    verifyKeyMiddleware
} from "discord-interactions";

import express from  "express";
import { configDotenv } from "dotenv";
configDotenv();

import { info_action } from "./commands/info";
import { projects_action } from "./commands/projects";

const app = express();

app.post("/interactions", verifyKeyMiddleware(process.env.PUBLIC_KEY), async (req, res) =>
{
    const { type, data } = req.body;
    if (type == InteractionType.PING)
        { res.send({ type: InteractionResponseType.PONG }); return; }

    if (type == InteractionType.APPLICATION_COMMAND)
    {
        const command = data.name;
        if (command == "info") { res.send(info_action(data)); }
        else if (command == "project") { res.send(projects_action(data)); }
        else
        {
            res.send
            ({
                type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
                data: { content: "That command is not implemented yet!\n~# help me" }
            });
        }
        return;
    }

    res.status(400).send("Request data not supported.");
});

app.use((req, res) => { res.status(404).send("Endpoint not found..."); })

export default app;