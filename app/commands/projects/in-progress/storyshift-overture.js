import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function storyshift_overture(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/in-progress/storyshift-overture";
    const save_media =
    {
        media: { url: `${url}/save.png` },
        description: "Save"
    };
    const battle_media =
    {
        media: { url: `${url}/battle.png` },
        description: "Papyrus battle"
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
                            # Storyshift Overture
                            ## IN PROGRESS
                            Gamejolt: <https://gamejolt.com/games/storyshift-overture/875146>
                            Soundcloud: <https://soundcloud.com/storyshift_ot>
                            Website: <https://team-theatrical.neocities.org>
                            Youtube: <https://www.youtube.com/@TeamTheatrical_SO>
                            Twitter: <https://x.com/ShiftedTales>

                            A Storyshift take featuring new characters and lots of Papyrus.
                            Produced by **Team Theatrical**.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [save_media, battle_media]
                    }
                ]
            }]
        }
    };
}