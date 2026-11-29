import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function ut_fighting_spirit(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/in-progress/ut-fighting-spirit";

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
                            # Undertale Fighting Spirit
                            ## IN PROGRESS
                            Gamejolt: <https://gamejolt.com/games/UNDERTALEfs/967357>

                            A bravery soul take following Harry through new areas.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items:
                        [
                            { media: { url: `${url}/promo1.png` }, description: "Promo art 1" },
                            { media: { url: `${url}/promo2.png` }, description: "Promo art 2" }
                        ]
                    }
                ]
            }]
        }
    };
}