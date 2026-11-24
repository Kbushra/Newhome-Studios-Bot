import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";

export function open_hires_action(data)
{
    return {
        type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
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
                    content: "Some open roles on NHS projects: *insert stuff*"
                }]
            }]
        }
    };
}

export const open_hires_command =
{
    name: "open-hires",
    description: "Check if NHS is doing any hiring currently."
};