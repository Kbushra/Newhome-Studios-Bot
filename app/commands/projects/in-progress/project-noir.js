import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function project_noir(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/in-progress/project-noir";
    const beast_media =
    {
        media: { url: `${url}/beast.png` },
        description: "Beast art"
    };

    return {
        type: InteractionResponseType.ChannelMessageWithSource,
        data:
        {
            flags: MessageFlags.IsComponentsV2,
            components:
            [{
                type: ComponentType.Container,
                accent_color: 0xFFFFFF,
                components:
                [
                    {
                        type: ComponentType.TextDisplay,
                        content: trim_lines_start
                        (`
                            # Project Noir
                            ## IN PROGRESS
                            Twitter: <https://x.com/Hectordudeman>

                            A completely original animation made as a fangame for Undertale & Nier, using Mortis Ghost's OFF as an inspiration for art.
                            You play as a Lost Soul navigating a mirror dimension.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [beast_media]
                    }
                ]
            }]
        }
    };
}