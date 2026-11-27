import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../trim-line-start.js";

export default function undertem(body)
{
    const image_url = "https://newhome-studios-bot.vercel.app/assets/images/undertem";
    const ruins_media =
    {
        media:
        {
            url: `${image_url}/ruins.png`,
            width: 1280,
            height: 720,
            content_type: "image/png"
        },
        description: "Ruins promo art"
    };
    const funddertem_media =
    {
        media:
        {
            url: `${image_url}/funddertem.png`,
            width: 1240,
            height: 1240,
            content_type: "image/png",
        },
        description: "Funddertem promo art"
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
                            # Lacrimosa
                            ## IN PROGRESS
                            Soundcloud: <https://soundcloud.com/your_funeral>
                            Server: <https://discord.gg/GmCjyJhWW9>

                            A new Dusttale take, with amazing art and battle ui, as well as a TP mechanic.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [ruins_media, funddertem_media]
                    }
                ]
            }]
        }
    };
}