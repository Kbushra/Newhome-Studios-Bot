import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../trim-line-start.js";

export default function drp_legend(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/drp-legend";
    const flowery_media =
    {
        media:
        {
            url: `${url}/flowery.webp`,
            width: 1536,
            height: 894,
            content_type: "image/webp"
        },
        description: "Flowery!"
    };
    const shadowguy_media =
    {
        media:
        {
            url: `${url}/shadowguy.webp`,
            width: 955,
            height: 642,
            content_type: "image/webp",
        },
        description: "Shadowguy quizzes itself..."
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
                            # Deltarune RP: The Legend
                            ## IN PROGRESS
                            Roblox: <https://www.roblox.com/games/133915586928623/Deltarune-RP-The-Legend-Open-Beta>
                            Twitter: <https://x.com/DR_TheLegend>

                            A Roblox game that lets you roleplay as whatever characters you want from Deltarune, and go through the Deltarune light world, dark world and battle.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [flowery_media, shadowguy_media]
                    }
                ]
            }]
        }
    };
}