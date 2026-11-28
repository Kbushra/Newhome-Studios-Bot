import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function poltergeist(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/in-progress/poltergeist";
    const chara_media =
    {
        media: { url: `${url}/chara.jpg` },
        description: "Chara battle art"
    };
    const sans_media =
    {
        media: { url: `${url}/sans.gif` },
        description: "Sans battle art"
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
                            # Poltergeist
                            ## IN PROGRESS
                            Soundcloud: <https://soundcloud.com/pgrpg2>, <https://soundcloud.com/poltergeistextra>
                            Youtube: <https://www.youtube.com/channel/UCViRhwuISA-4YjZOYtG7H7w>
                            Discord: <https://discord.gg/szu32rQku>

                            A soundtrack following an entirely unique AU where humans found otherworldly spirits underground after being locked away by monsterkind.
                            A transformation to the world occured...
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [chara_media, sans_media]
                    }
                ]
            }]
        }
    };
}