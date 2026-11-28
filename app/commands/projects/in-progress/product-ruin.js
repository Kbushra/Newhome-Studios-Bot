import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import trim_lines_start from "../../../trim-line-start.js";

export default function product_ruin(body)
{
    const url = "https://newhome-studios-bot.vercel.app/assets/projects/in-progress/product-ruin";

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
                [{
                    type: ComponentType.TextDisplay,
                    content: trim_lines_start
                    (`
                        # Product Ruin
                        ## IN PROGRESS
                        There are no socials.

                        An AU where Alphys is instated as Queen of the Underground after Flowey absorbed Asgore's soul.
                        It led to a civil war occuring between the Royal Guards and the robotic police force.
                    `)
                }]
            }]
        }
    };
}