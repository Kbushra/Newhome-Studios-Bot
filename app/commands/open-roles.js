import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType,
    ApplicationIntegrationType,
    InteractionContextType
} from "discord-api-types/v10";
import trim_lines_start from "../trim-line-start.js";

export function open_roles_action(body)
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
                    content: trim_lines_start
                    (`
                        # Open Roles
                        Many of our projects have been able to progress without extra assistance, but some are still refining or assembling their team.
                        To decide which of these you may want to take a look at, use the \`/project info\` command.
                        Roles that are **bolded** are urgently needed.
                        
                        Core Dusttale - Programmers (Gamemaker)
                        Storyshift Overture - Writers
                        Product Ruin - **Programmers (Gamemaker)**, **Artists (Sprite, Tileset)**, Writer
                        Project Noir - Musicians
                        Under Blue Skies - Musicians
                        Beyonddream - **Programmers (Gamemaker)**, **Artists (Tileset)**, Musicians
                        Wait for Me - **Programmers (Gamemaker)**
                        UT Purple - **Programmers (Gamemaker)**
                    `)
                }]
            }]
        }
    };
}

export const open_roles_command =
{
    name: "open-roles",
    description: "Check what roles are open for NHS partnered projects.",
    integration_types: [ApplicationIntegrationType.UserInstall, ApplicationIntegrationType.GuildInstall],
    contexts: [InteractionContextType.BotDM, InteractionContextType.Guild, InteractionContextType.PrivateChannel]
};