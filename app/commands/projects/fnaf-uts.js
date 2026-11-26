import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../trim-line-start.js";

export default function fnaf_uts(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/fnaf-uts";
    const banner_media =
    {
        media:
        {
            url: `${url}/banner.webp`,
            width: 1280,
            height: 320,
            content_type: "image/webp"
        },
        description: "Banner art"
    };
    const concept_media =
    {
        media:
        {
            url: `${url}/concept.png`,
            width: 872,
            height: 606,
            content_type: "image/png"
        },
        description: "Animatronic concept art"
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
                            # FNAF: Under The Stage
                            ## IN PROGRESS
                            Gamejolt: <https://gamejolt.com/games/fnafuts/1043245>
                            Website: <https://fnafuts.com>
                            Youtube: <https://www.youtube.com/channel/UCvHeA8pwWS19lqDN5Aw0r7A>
                            Twitter: <https://x.com/FNAFUTS>

                            A crossover AU between FNAF and UT, where Frisk gets to interact with the animatronics.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [banner_media, concept_media]
                    }
                ]
            }]
        }
    };
}