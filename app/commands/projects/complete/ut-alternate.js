import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function ut_alternate(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/complete/ut-alternate";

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
                            # Undertale Alternate
                            ## COMPLETE
                            Soundcloud: <https://soundcloud.com/ut-alt-1>, <https://soundcloud.com/ut-alt-2>

                            An alternate take on Undertale's soundtrack.
                            Planned to come with a mod changing the soundtracks in-game.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items:
                        [
                            { media: { url: `${url}/megalovania.jpg` }, description: "Cover for Megalovania" },
                            { media: { url: `${url}/omega-flowey.jpg` }, description: "Cover for A Flower's Final" }
                        ]
                    }
                ]
            }]
        }
    };
}