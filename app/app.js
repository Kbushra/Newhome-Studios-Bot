import
{
    InteractionType,
    InteractionResponseType,
    verifyKeyMiddleware
} from "discord-interactions";

import express from  "express";
import { configDotenv } from "dotenv";
configDotenv();

import { info_action } from "./commands/info.js";
import { project_action } from "./commands/project.js";
import { jam_action } from "./commands/jam.js";
import { open_hires_action } from "./commands/open-hires.js";
import { open_roles_action } from "./commands/open-roles.js";
import path from "path";

const app = express();

app.post("/interactions", verifyKeyMiddleware(process.env.PUBLIC_KEY), async (req, res) =>
{
    const { type, data } = req.body;
    if (type == InteractionType.PING)
        { res.send({ type: InteractionResponseType.PONG }); return; }

    if (type == InteractionType.APPLICATION_COMMAND)
    {
        const command = data.name;
        switch (command)
        {
            case "info": res.send(info_action(data)); return;
            case "project": res.send(project_action(data)); return;
            case "jam": res.send(jam_action(data)); return;
            case "open-hires": res.send(open_hires_action(data)); return;
            case "open-roles": res.send(open_roles_action(data)); return;
        }

        res.send
        ({
            type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
            data: { content: "That command is not implemented yet!\n-# help me" }
        });
        return;
    }

    res.status(400).send("Request data not supported.");
});

const public_path = path.join(process.cwd(), "public");
app.use(express.static(public_path));
app.use((req, res) => { res.sendStatus(404); })

export default app;