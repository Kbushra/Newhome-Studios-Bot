import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../trim-line-start.js";

export default function autumn2026(body)
{
    const image_url = "https://newhome-studios-bot.vercel.app/assets/jams/autumn2026";
    const ninja_ghost_buster_media =
    {
        media:
        {
            url: `${image_url}/ninja-ghost-buster.png`,
            width: 1386,
            height: 960,
            content_type: "image/png"
        },
        description: "Ninja Ghost Busters thumbnail"
    };
    const sweet_echos_media =
    {
        media:
        {
            url: `${image_url}/sweet-echos.png`,
            width: 315,
            height: 250,
            content_type: "image/png",
        },
        description: "Sweet Echos thumbnail"
    };
    const abyss_media =
    {
        media:
        {
            url: `${image_url}/abyss.png`,
            width: 1024,
            height: 1024,
            content_type: "image/png",
        },
        description: "Abyss thumbnail"
    };
    const scissors_beats_rock_media =
    {
        media:
        {
            url: `${image_url}/scissors-beats-rock.png`,
            width: 1274,
            height: 713,
            content_type: "image/png",
        },
        description: "Scissors Beats Rock thumbnail"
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
                            # Newhome Public Autumn Jam 2026
                            Sadly, the public jam was cancelled, but as for the private one..!
                            # Newhome Private Autumn Jam 2026
                            Jam link: https://itch.io/jam/newhome-private-autumn-jam-2026
                            Ninja Ghost Buster (1st): https://jpft.itch.io/ninja-ghostbuster
                            Sweet Echos (2nd): https://keepchatting.itch.io/sweet-echos
                            Abyss (3rd): https://namuframes.itch.io/abyss
                            Scissors Beats Rock (4th): https://kryspigames.itch.io/scissors-beats-rock

                            ## Overview
                            <:iku_starstruck:1574459348946653225> For being the first jam hosted by Newhome Studios, this jam was pretty successful!
                            Many found the week break from UTDR projects to be enjoyable, and the results were pretty fun.
                            There were some problems though, like how the team for Scissors Beats Rock started their game very late, so couldn't make enough, and Abyss was too ambitious.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [ninja_ghost_buster_media, sweet_echos_media, abyss_media, scissors_beats_rock_media]
                    }
                ]
            }]
        }
    };
}