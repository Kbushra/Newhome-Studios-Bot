import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../trim-line-start.js";

export default function floweytale(body)
{
    const image_url = "https://newhome-studios-bot.vercel.app/assets/images/floweytale";
    const promo_media =
    {
        media:
        {
            url: `${image_url}/promo.webp`,
            width: 1346,
            height: 2430,
            content_type: "image/webp"
        },
        description: "Newsletter promo art"
    };
    const poster_media =
    {
        media:
        {
            url: `${image_url}/poster.webp`,
            width: 2786,
            height: 5080,
            content_type: "image/webp",
        },
        description: "Poster art"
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
                            # Floweytale
                            ## IN PROGRESS
                            Gamejolt: <https://gamejolt.com/games/Determination/922941>
                            Server: <https://discord.gg/rQsSjFRs2U>
                            Youtube: <https://www.youtube.com/@Floweytale-project>

                            An Undertale prequel following Flowey's life in every timeline, with the demo featuring Flowey's first timeline.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [promo_media, poster_media]
                    }
                ]
            }]
        }
    };
}