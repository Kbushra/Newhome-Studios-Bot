import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function beyonddream(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/in-progress/beyonddream";
    const banner_media =
    {
        media: { url: `${url}/banner.png` },
        description: "Banner art"
    };
    const cities_media =
    {
        media: { url: `${url}/cities.png` },
        description: "Cities concept art"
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
                            # Beyonddream
                            ## IN PROGRESS
                            Gamejolt: <https://gamejolt.com/games/underswap/1021387>
                            Soundcloud: <https://soundcloud.com/beyonddream>
                            
                            An AU where monsterkind banished humanity underground, and you must try and free humans.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [banner_media, cities_media]
                    }
                ]
            }]
        }
    };
}