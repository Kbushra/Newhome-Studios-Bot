import PROJECTS from "./projects.js";
import { configDotenv } from "dotenv";
configDotenv();

const url = `https://discord.com/api/v10/applications/${process.env.APP_ID}/commands`;
const commands =
[
    {
        name: "info",
        description: "Get some info about Newhome Studios."
    },
    {
        name: "project",
        description: "Get some info about an affiliated project.",
        options:
        [
            {
                type: 3, //string
                name: "name",
                description: "The name of the project.",
                required: true,
                
                choices:
                [
                    {
                        name: "Undertem",
                        value: PROJECTS.UNDERTEM
                    },
                    {
                        name: "Floweytale",
                        value: PROJECTS.FLOWEYTALE
                    }
                ]
            }
        ]
    }
];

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
        console.log(data);
    }
    else { console.log("Commands added successfully!"); }
}
catch (err) { console.error(err); }