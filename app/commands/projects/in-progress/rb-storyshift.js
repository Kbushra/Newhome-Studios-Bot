import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function rb_storyshift(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/in-progress/rb-storyshift";
    const snowdin_media =
    {
        media: { url: `${url}/snowdin.png` },
        description: "Snowdin entrance"
    };
    const papyrus_media =
    {
        media: { url: `${url}/papyrus.png` },
        description: "Papyrus promo art"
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
                            # RB! Storyshift
                            ## IN PROGRESS
                            Gamejolt: <https://gamejolt.com/games/rbstoryshift/971564>
                            Soundcloud: <https://on.soundcloud.com/PWgBgUQmXdv3tycQ9>
                            Server: <https://discord.gg/EeHsEm7HRQ>
                            Youtube: <https://www.youtube.com/@XeroX4614/videos>

                            A Storyshift take that is near finished for it's Snowdin demo!
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [snowdin_media, papyrus_media]
                    }
                ]
            }]
        }
    };
}