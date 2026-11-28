import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function under_blue_skies(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/in-progress/under-blue-skies";
    const promo_media =
    {
        media: { url: `${url}/promo.png` },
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
                            # Under Blue Skies
                            ## IN PROGRESS
                            Gamejolt: <https://gamejolt.com/games/underblueskies/1116187>
                            Bluesky (just realised how ironic this is): <https://bsky.app/profile/under-blue-skies.bsky.social>

                            A patience soul take following Lulu where you can never fight!
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [promo_media]
                    }
                ]
            }]
        }
    };
}