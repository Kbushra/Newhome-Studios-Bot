import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function undertem(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/in-progress/undertem";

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
                            # Undertem
                            ## IN PROGRESS
                            Soundcloud: https://soundcloud.com/mediaocre
                            Gamejolt: https://gamejolt.com/games/undertem/1059876
                            Youtube: https://www.youtube.com/channel/UCfIU7VrbukxsHEFDUFtKiEA
                            **Funddertem (available to play)**: https://keepchatting.itch.io/funddertem

                            An AU that takes place when Frisk fell down 100 years later than they should have.
                            The Temmies revolted against the rest of monsterkind and set up a dictatorship.
                            Produced by **Mediaocre Games**.

                            Funddertem is a clicker game which is part of Undertem's yearly April fools games.
                            It involves funding college for Temmies, and features characters from other NHS projects.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items:
                        [
                            { media: { url: `${url}/ruins.png` }, description: "Ruins promo art" },
                            { media: { url: `${url}/funddertem.png` }, description: "Funddertem promo art" }
                        ]
                    }
                ]
            }]
        }
    };
}