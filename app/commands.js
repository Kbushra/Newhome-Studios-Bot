import { configDotenv } from "dotenv";
configDotenv();

import { info_command } from "./commands/info.js";
import { project_command } from "./commands/project.js";
import { jam_command } from "./commands/jam.js";
import { open_hires_command } from "./commands/open-hires.js";
import { open_roles_command } from "./commands/open-roles.js";
import { faq_command } from "./commands/faq.js";
import { report_command } from "./commands/report.js";
import { hometown_command } from "./commands/hometown.js";

const url = `https://discord.com/api/v10/applications/${process.env.APP_ID}/commands`;
const commands = [info_command, hometown_command, faq_command, project_command, jam_command, report_command, open_hires_command, open_roles_command];

try
{
    const res = await fetch(url,
    {
        headers:
        {
            "Authorization": `Bot ${process.env.DISCORD_TOKEN}`,
            "Content-Type": "application/json",
            "User-Agent": "Newhome Studios"
        },
        method: "PUT",
        body: JSON.stringify(commands)
    });

    if (!res.ok)
    {
        const data = await res.json();
        console.log(JSON.stringify(data));
    }
    else { console.log("Commands added successfully!"); }
}
catch (err) { console.error(err); }

const get_url = `https://discord.com/api/v10/applications/${process.env.APP_ID}/commands`;
const get_res = await fetch(get_url, { headers: { "Authorization": `Bot ${process.env.DISCORD_TOKEN}` }, method: "GET" });
console.log(await get_res.json());