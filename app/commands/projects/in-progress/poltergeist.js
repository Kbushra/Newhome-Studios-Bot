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

                            A Storyswap soundtrack following a world where humanity lost the war.
                            To escape the underground, humanity dug deep into the earth, discovering a world of otherworldly spirits... forever changing the earth.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items:
                        [
                            { media: { url: `${url}/poster.png` }, description: "Poster art" },
                            { media: { url: `${url}/chara.jpg` }, description: "Chara battle art" }
                        ]
                    }
                ]
            }]
        }
    };
}