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

                        An AU where a civil war between the disbanded Royal Guard and robots is occurring.
                        Will you be able to help the monsters of the Underground or save yourself?
                    `)
                }]
            }]
        }
    };
}