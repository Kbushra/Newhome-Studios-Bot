import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";

export function info_action(body)
{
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
                    content: "Hi, it's me, the Newhome Studios guy."
                }]
            }]
        }
    };
}

export const info_command =
{
    name: "info",
    description: "Get some info about Newhome Studios."
};