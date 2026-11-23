import { configDotenv } from "dotenv";
configDotenv();

const url = `https://discord.com/api/v10/applications/${process.env.APP_ID}/commands`;
const commands =
[
    {
        name: "test",
        description: "test"
    },
    {
        name: "test2",
        description: "test2"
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