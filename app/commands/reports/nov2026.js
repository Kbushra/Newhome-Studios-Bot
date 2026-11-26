import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";

export default function nov2026(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/reports/nov2026";
    return {
        type: InteractionResponseType.ChannelMessageWithSource,
        data:
        {
            attachments: [{ filename: "report.md", description: "The report for November 2026", url: `${url}/report.md` }],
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
            }]
        }
    };
}