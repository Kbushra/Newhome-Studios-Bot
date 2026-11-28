import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function lacrimosa(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/in-progress/lacrimosa";
    const promo_media =
    {
        media: { url: `${url}/promo.png` },
        description: "Promo art"
    };
    const attack_media =
    {
        media: { url: `${url}/attack.gif` },
        description: "Sans attack animation"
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
                        items: [promo_media, attack_media]
                    }
                ]
            }]
        }
    };
}