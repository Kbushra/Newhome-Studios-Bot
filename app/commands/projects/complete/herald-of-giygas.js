import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function herald_of_giygas(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/complete/herald-of-giygas";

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
                            # Herald of Giygas
                            ## COMPLETE
                            Soundcloud: <https://soundcloud.com/undertaleheraldofgiygas>
                            
                            A soundtrack themed around how the power of saving messes with porky's time manipulation abilities.
                            They start to bring the two worlds together closer than ever before...
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items:
                        [
                            { media: { url: `${url}/logo.jpg` }, description: "Logo art" },
                            { media: { url: `${url}/flowerbed.jpg` }, description: "Flowerbed" }
                        ]
                    }
                ]
            }]
        }
    };
}