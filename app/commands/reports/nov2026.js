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

export default function nov2026(body)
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
                    file: "attachment://report.md"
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

    const url = `https://discord.com/api/v10/webhooks/${process.env.APP_ID}/${body.token}/messages/@original`;
    setTimeout(async () =>
    {
        const message = await fetch(url, { method: "PATCH", body: data });
        console.log(`PATCH ${url}, RESPONSE ${message}`);
    }, 1);
    
    return { type: InteractionResponseType.DeferredChannelMessageWithSource };
}