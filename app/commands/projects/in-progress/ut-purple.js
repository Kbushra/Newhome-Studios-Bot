import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function ut_purple(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/in-progress/ut-purple";
    const ost_media =
    {
        media: { url: `${url}/ost.png` },
        description: "Genocide OST art"
    }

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
                            # Undertale Purple
                            Youtube: <https://www.youtube.com/watch?v=n1ZNtC7_RYM&list=PLXUb8eu-CE0QWQp6b1jD0xzEEZlzpmjIU>

                            A perseverance soul take where Audrey must gather info about monsterkind to bring back to the surface and judge how morally 'good' they are.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [ost_media]
                    }
                ]
            }]
        }
    };
}