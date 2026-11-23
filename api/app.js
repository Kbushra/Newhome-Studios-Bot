import
{
    InteractionType,
    InteractionResponseType,
    verifyKeyMiddleware
} from "discord-interactions";

import
{
    MessageFlags,
    ComponentType
} from "discord-api-types/v10";

import express from  "express";
import { configDotenv } from "dotenv";
configDotenv();

import PROJECTS from "./projects.js";

const app = express();

app.post("/interactions", verifyKeyMiddleware(process.env.PUBLIC_KEY), async (req, res) =>
{
    const { type, data } = req.body;
    if (type == InteractionType.PING)
        { res.send({ type: InteractionResponseType.PONG }); return; }

    if (type == InteractionType.APPLICATION_COMMAND)
    {
        const command = data.name;
        if (command == "info")
        {
            res.send
            ({
                type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
                data:
                {
                    flags: MessageFlags.IsComponentsV2,
                    components:
                    [{
                        type: ComponentType.Container,
                        accent_color: 0xFFFFFF,
                        components:
                        [{
                            type: ComponentType.TextDisplay,
                            content: "Hi, it's me, the Newhome Studios guy."
                        }]
                    }]
                }
            });
        }
        else if (command == "project")
        {
            const project_name = data.options[0].value;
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
                data: { content: "That command is not implemented yet!\n~# help me" }
            });
        }
        return;
    }

    res.status(400).send("Request data not supported.");
});

app.use((req, res) => { res.status(404).send("Endpoint not found..."); })

export default app;