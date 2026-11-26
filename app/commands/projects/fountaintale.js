import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../trim-line-start.js";

export default function fountaintale(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/fountaintale";
    const chars_media =
    {
        media:
        {
            url: `${url}/chars.png`,
            width: 2198,
            height: 1351,
            content_type: "image/png"
        },
        description: "Character art"
    };
    const stella_media =
    {
        media:
        {
            url: `${url}/stella.png`,
            width: 650,
            height: 650,
            content_type: "image/png",
        },
        description: "Stella art"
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
                            # Fountaintale
                            ## IN PROGRESS
                            Socials are outdated, will be posted later.

                            An Undertale sequel that incorporates Deltarune styled gameplay into it's unique worlds with new characters!
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [chars_media, stella_media]
                    }
                ]
            }]
        }
    };
}