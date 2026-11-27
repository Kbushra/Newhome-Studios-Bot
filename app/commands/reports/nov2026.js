import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import fs from "fs";
import path from "path";
import { configDotenv } from "dotenv";
configDotenv();

export default async function nov2026(body)
{
    let data = new FormData();
    data.append("payload_json", JSON.stringify
    ({
        type: InteractionResponseType.ChannelMessageWithSource,
        data:
        {
            flags: MessageFlags.IsComponentsV2,
            components:
            [{
                type: ComponentType.Container,
                accent_color: 0xFFFFFF,
                components:
                [{
                    type: ComponentType.File,
                    file:
                    {
                        url: "attachment://report.md",
                        content_type: "text/plain"
                    }
                }]
            }],
            attachments:
            [{
                id: 0,
                filename: "report.md",
                description: "The report for November 2026"
            }]
        }
    }));
    
    const report_path = path.join(process.cwd(), "public", "assets", "reports", "nov2026", "report.md");
    const report = fs.readFileSync(report_path, "utf8");
    data.append("files[0]", new Blob([report]), "report.md");

    const res = await fetch(`https://discord.com/api/v10/interactions/${body.id}/${body.token}/callback`, { method: "POST", body: data });
    console.log(`Status ${res.status}, Body ${await res.text()}`);

    return {};
}