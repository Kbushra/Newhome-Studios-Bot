import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function under_blue_skies(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/in-progress/under-blue-skies";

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
                            # Under Blue Skies
                            ## IN PROGRESS
                            Gamejolt: <https://gamejolt.com/games/underblueskies/1116187>
                            Bluesky (just realised how ironic this is): <https://bsky.app/profile/under-blue-skies.bsky.social>

                            A patience soul take with only one route. Can you prove yourself patient when life demands it most?
                            Featuring a more character oriented story, with voice acted graphic novel scenes inspired by games Danganronpa and DDLC.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [{ media: { url: `${url}/promo.png` }, description: "Promo art" }]
                    }
                ]
            }]
        }
    };
}