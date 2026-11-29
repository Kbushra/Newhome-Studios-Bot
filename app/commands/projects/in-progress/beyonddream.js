import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function beyonddream(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/in-progress/beyonddream";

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
                            # Beyonddream
                            ## IN PROGRESS
                            Gamejolt: <https://gamejolt.com/games/underswap/1021387>
                            Soundcloud: <https://soundcloud.com/beyonddream>
                            
                            A swap AU where monsters banished humanity deep below the earth.
                            You play as a failed experiment with a new will of their own who went in a quest to save and free the humans before their last breath.
                            Explore a new world that is the surface while following a strange individual and companion named the Nomad.
                            Will you help them to move on or will you erase them and doom this world?
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items:
                        [
                            { media: { url: `${url}/banner.png` }, description: "Banner art" },
                            { media: { url: `${url}/cities.png` }, description: "Cities concept art" }
                        ]
                    }
                ]
            }]
        }
    };
}