import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function wait_for_me(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/in-progress/wait-for-me";
    const day_media =
    {
        media: { url: `${url}/day.png` },
        description: "Day character sheet"
    };
    const peep_media =
    {
        media: { url: `${url}/peep.png` },
        description: "Peep promo art"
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
                            # Wait for Me
                            ## IN PROGRESS
                            Gamejolt: <https://gamejolt.com/games/ut_wait_for_me/1074458>
                            Youtube: <https://www.youtube.com/@UNDERTALEwaitforme>
                            Server: <https://discord.gg/kFaxsPW76U>

                            A patience soul take where you follow Day and their companions as they get lost from the Ruins.
                            Day embarks on an adventure to be able to live with Toriel again.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [day_media, peep_media]
                    }
                ]
            }]
        }
    };
}