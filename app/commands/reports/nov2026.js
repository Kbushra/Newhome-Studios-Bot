import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import fs from "fs";

export default function nov2026(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/reports/nov2026";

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
    
    const report = fs.readFileSync("/assets/reports/nov2026/report.md", "utf8")
    data.append("files[0]", new Blob([report]), "report.md");
    
    return data;
}