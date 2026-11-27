import
{
    InteractionType,
    InteractionResponseType,
    verifyKeyMiddleware
} from "discord-interactions";

import path from "path";
import express from  "express";
import { Readable } from "stream";
import { FormDataEncoder } from "form-data-encoder";
import { configDotenv } from "dotenv";
configDotenv();

import { info_action } from "./commands/info.js";
import { project_action } from "./commands/project.js";
import { jam_action } from "./commands/jam.js";
import { open_hires_action } from "./commands/open-hires.js";
import { open_roles_action } from "./commands/open-roles.js";
import { faq_action } from "./commands/faq.js";
import { report_action } from "./commands/report.js";

const app = express();

app.post("/interactions", verifyKeyMiddleware(process.env.PUBLIC_KEY), async (req, res) =>
{
    if (req.body.type === InteractionType.PING)
        { res.send({ type: InteractionResponseType.PONG }); return; }

    if (req.body.type === InteractionType.APPLICATION_COMMAND)
    {
        switch (req.body.data.name)
        {
            case "info": res.send(info_action(req.body)); return;
            case "faq": res.send(faq_action(req.body)); return;
            case "project": res.send(project_action(req.body)); return;
            case "jam": res.send(jam_action(req.body)); return;
            case "report":
                const data = report_action(req.body);
                const encoder = new FormDataEncoder(data);
                res.send
                ({
                    type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
                    data: { content: "That command is not implemented yet!\n-# help me" }
                });
                //res.setHeaders(encoder.headers);
                //res.send(Readable.from(encoder.encode()));
            return;
            case "open-hires": res.send(open_hires_action(req.body)); return;
            case "open-roles": res.send(open_roles_action(req.body)); return;
        }

        res.send
        ({
            type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
            data: { content: "That command is not implemented yet!\n-# help me" }
        });
        return;
    }

    if (req.body.type === InteractionType.MESSAGE_COMPONENT)
    {
        const id = req.body.data.custom_id;
        const bar_index = id.indexOf("|");
        if (bar_index === -1)
        {
            res.send
            ({
                type: InteractionResponseType.UPDATE_MESSAGE,
                data: { content: "The programmer did not follow the `command name|id` syntax...\n-# help me" }
            });
            return;
        }

        switch (id.slice(0, bar_index))
        {
            case "project list": res.send(project_action(req.body)); return;
        }

        res.send
        ({
            type: InteractionResponseType.UPDATE_MESSAGE,
            data: { content: "That component update is not implemented yet!\n-# help me" }
        });
        return;
    }

    res.status(400).send("That interaction is not implemented yet!\n-# help me");
});

const public_path = path.join(process.cwd(), "public");
app.use(express.static(public_path));
app.use((req, res) => { res.sendStatus(404); })

export default app;