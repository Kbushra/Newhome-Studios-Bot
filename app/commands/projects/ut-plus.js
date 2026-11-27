import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../trim-line-start.js";

export default function ut_plus(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/ut-plus";
    const icon_media =
    {
        media: { url: `${url}/icon.png` },
        description: "Icon"
    };
    const sans_media =
    {
        media: { url: `${url}/sans.webp` },
        description: "Revamped sans art"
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
                            # Undertale Plus
                            ## MOVED AWAY (left NHS mid-development)
                            Gamejolt: <https://gamejolt.com/games/undertaleplus/895064>
                            Website: <https://undertaleplus.com>
                            Twitter: <https://x.com/UndertalePlus>
                            Youtube: <https://www.youtube.com/@UndertalePlus>
                            Server: <https://discord.gg/mCXzB44sNd>

                            A mod heavily improving on every aspect of Undertale!  
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [icon_media, sans_media]
                    }
                ]
            }]
        }
    };
}