import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../trim-line-start.js";

export default function undertem(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/undertem";
    const ruins_media =
    {
        media:
        {
            url: `${url}/ruins.png`,
            width: 1280,
            height: 720,
            content_type: "image/png"
        },
        description: "Ruins promo art"
    };
    const funddertem_media =
    {
        media:
        {
            url: `${url}/funddertem.png`,
            width: 1240,
            height: 1240,
            content_type: "image/png",
        },
        description: "Funddertem promo art"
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
                            # Undertem
                            ## IN PROGRESS
                            Soundcloud: https://soundcloud.com/mediaocre
                            Gamejolt: https://gamejolt.com/games/undertem/1059876
                            Youtube: https://www.youtube.com/channel/UCfIU7VrbukxsHEFDUFtKiEA
                            **Funddertem (available to play)**: https://keepchatting.itch.io/funddertem

                            An AU that takes place when Frisk fell down 100 years later than they should have.
                            The Temmies revolted against the rest of monsterkind and set up a dictatorship.
                            Produced by **Mediaocre Games**.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [ruins_media, funddertem_media]
                    }
                ]
            }]
        }
    };
}