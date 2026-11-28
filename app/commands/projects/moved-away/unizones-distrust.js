import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function unizones_distrust(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/moved-away/unizones-distrust";
    const banner_media =
    {
        media: { url: `${url}/banner.webp` },
        description: "Banner art"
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
                            # Unizone's Underswap: Distrust
                            ## MOVED AWAY
                            Gamejolt: <https://gamejolt.com/games/UnizoneDistrust/374823>

                            An underswap take featuring Disbelief Papyrus.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [banner_media]
                    }
                ]
            }]
        }
    };
}