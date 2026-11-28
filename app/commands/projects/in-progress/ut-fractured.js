import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function ut_fractured(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/in-progress/ut-fractured";
    const battle_media =
    {
        media: { url: `${url}/battle.mp4` },
        description: "Battle showcase"
    };
    const entrance_media =
    {
        media: { url: `${url}/entrance.mp4` },
        description: "Entrance showcase"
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
                            # Undertale Fractured
                            ## IN PROGRESS
                            Gamejolt: <https://gamejolt.com/games/UndertaleFractured/933804>

                            A sequel AU following the Queen Toriel Neutral Route, where Undyne overthrows the Queen, and a new human falls down.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [entrance_media, battle_media]
                    }
                ]
            }]
        }
    };
}