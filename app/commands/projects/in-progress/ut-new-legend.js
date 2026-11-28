import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function undertem(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/in-progress/ut-new-legend";
    const banner_media =
    {
        media: { url: `${url}/banner.png` },
        description: "Banner art"
    };
    const toaster_media =
    {
        media: { url: `${url}/toaster.png` },
        description: "Team Toaster"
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
                            # Undertale New Legend
                            ## IN PROGRESS
                            Gamejolt: <https://gamejolt.com/games/NEWLEGEND/922944>

                            Follows the story of a new fallen child, as they meet different monsters (some you may recognise from Deltarune) and explore new areas!
                            Produced by **Team Toaster**.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [banner_media, toaster_media]
                    }
                ]
            }]
        }
    };
}