import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../trim-line-start.js";

export default function ch6_remedy(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/ch6-remedy";
    const rooms_media =
    {
        media:
        {
            url: `${url}/rooms.png`,
            width: 1280,
            height: 960,
            content_type: "image/png"
        },
        description: "Rooms concept art"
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
                            # Deltarune Chapter 6: Remedy
                            ## IN PROGRESS
                            Soundcloud: <https://soundcloud.com/6remedy>
                            Youtube: <https://www.youtube.com/channel/UC1Jqa30LAOtCMf1XdHB1BGw>

                            An AU where Chapter 6 of Deltarune takes place in the Hospital.
                            (...or is it an AU? Since we don't really know what will actually happen in chapter 6...)  
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [rooms_media]
                    }
                ]
            }]
        }
    };
}