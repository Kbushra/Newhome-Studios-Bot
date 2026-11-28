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

                            Lacrimosa is a DUSTTALE take, featuring a completely altered plotline and visual storytelling style.
                            With completely refurbished UI, custom magic system, and a demo on the way
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items:
                        [
                            { media: { url: `${url}/camera.png` }, description: "Snowdin camera" },
                            { media: { url: `${url}/attack.gif` }, description: "Sans attack animation" }
                        ]
                    }
                ]
            }]
        }
    };
}