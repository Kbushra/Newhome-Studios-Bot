import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../trim-line-start.js";

export default function dr_uzumaki(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/dr-uzumaki";
    const banner_media =
    {
        media: { url: `${url}/banner.webp` },
        description: "Banner art"
    };
    const tessa_media =
    {
        media: { url: `${url}/tessa.png` },
        description: "Chapter 3 Tessa round"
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
                            # Deltarune Uzumaki
                            ## MOVED AWAY (left NHS mid-development)
                            Gamejolt: <https://gamejolt.com/games/dr_uzumaki/1003861>
                            Soundcloud: <https://soundcloud.com/directed-by-dreams>
                            Website: <https://deltaruneuzumaki.neocities.org>
                            Youtube: <https://www.youtube.com/@RazFraz>

                            An alternate take from Deltarune's chapter 3 all the way to chapter 7.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [banner_media, tessa_media]
                    }
                ]
            }]
        }
    };
}