import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";

export function open_roles_action(data)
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

export const open_roles_command =
{
    name: "open-roles",
    description: "Check what roles are open for NHS partnered projects."
};