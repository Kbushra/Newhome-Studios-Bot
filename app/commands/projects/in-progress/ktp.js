import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function key_to_patience(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/in-progress/ktp";
    const promo_media =
    {
        media: { url: `${url}/promo.webp` },
        description: "Promo art"
    };
    const entrance_media =
    {
        media: { url: `${url}/entrance.png` },
        description: "New area entrance"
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
                            # Undertale Key to Patience
                            ## IN PROGRESS
                            Gamejolt: <https://gamejolt.com/games/UT_ktp/1049095>
                            Twitter: <https://x.com/UT_KTP>
                            
                            A patience soul take following Evelyn through new areas, with Toriel still being the Queen.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [promo_media, entrance_media]
                    }
                ]
            }]
        }
    };
}