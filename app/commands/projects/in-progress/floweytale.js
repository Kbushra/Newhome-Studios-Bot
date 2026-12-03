import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import { trim_lines_start } from "../../../utils.js";

export default function floweytale(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/in-progress/floweytale";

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
                            # Floweytale
                            ## IN PROGRESS
                            Gamejolt: <https://gamejolt.com/games/Determination/922941>
                            Server: <https://discord.gg/rQsSjFRs2U>
                            Website: <https://floweytale.org>
                            Youtube: <https://www.youtube.com/@Floweytale-project>
                            Twitter: <https://x.com/floweytalegame>
                            Bluesky: <https://bsky.app/profile/floweytaleproject.bsky.social>
                            Reddit: <https://www.reddit.com/user/Floweytaleproject/>
                            Tumblr: <https://www.tumblr.com/floweytaleproject>

                            An Undertale prequel following Flowey's life in every timeline, with the demo featuring Flowey's first timeline.
                            Takes a spin on the RPG elements of Undertale, making the game much more open-world with a branching narrative.
                            Produced by **Team Thorn**.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items:
                        [
                            { media: { url: `${url}/promo.webp` }, description: "Newsletter promo art" },
                            { media: { url: `${url}/poster.webp` }, description: "Poster art" }
                        ]
                    }
                ]
            }]
        }
    };
}