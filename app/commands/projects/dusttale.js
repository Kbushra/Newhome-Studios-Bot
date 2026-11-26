import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../trim-line-start.js";

export default function dusttale(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/dusttale";
    const banner_media =
    {
        media:
        {
            url: `${url}/banner.webp`,
            width: 700,
            height: 175,
            content_type: "image/webp"
        },
        description: "Banner art"
    };
    const promo_media =
    {
        media:
        {
            url: `${url}/promo.webp`,
            width: 700,
            height: 394,
            content_type: "image/webp",
        },
        description: "Promo art"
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
                            # Dusttale
                            ## IN PROGRESS
                            Gamejolt: <https://gamejolt.com/games/dusttale/1010185>
                            Soundcloud: <https://soundcloud.com/dusttaled>
                            Youtube: <https://www.youtube.com/@%EB%8D%94%EC%8A%A4%ED%8A%B8%ED%85%8C%EC%9D%BC>
                            Twitter: <https://x.com/C0RESYNC>

                            The semi-official Dusttale (one of the og creators participate in it).
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [banner_media, promo_media]
                    }
                ]
            }]
        }
    };
}