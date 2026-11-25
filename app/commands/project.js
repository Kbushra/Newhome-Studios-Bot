import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType,
    ApplicationCommandOptionType,
    InteractionType
} from "discord-api-types/v10";

import undertem from "./projects/undertem.js";
import floweytale from "./projects/floweytale.js";
import trim_lines_start from "../trim-line-start.js";

const PROJECTS =
{
    UNDERTEM: "undertem",
    FLOWEYTALE: "floweytale"
};

function list_data(category)
{
    const complete = trim_lines_start
    (`
        # COMPLETE
        - Herald of Giygas
        - Undertale Alternate
    `);
    const in_progress = trim_lines_start
    (`
        # IN PROGRESS
        - RB! Storyshift
        - Floweytale
        - Fountaintale
        - Deltarune RP: The Legend
        - Undertale New Legend
        - Lacrimosa
        - Poltergeist
        - Undertale Fractured
        - Undertale Key to Patience
        - Deltarune Chapter 6: Remedy
        - Five Nights at Freddy's: Under The Stage
        - Undertem
        - Dusttale
        - Storyshift Overture
        - Product Ruin
        - Project Noir
        - Undertale Fighting Spirit
        - Under Blue Skies
        - Beyonddream
        - Wait for Me
        - Undertale Purple
    `);
    const moved_away = trim_lines_start
    (`
        # PROJECTS MOVED AWAY
        - Deltarune Uzumaki
        - Undertale Plus
        - Unizone's Distrust
    `);
    
    let display = complete;
    switch (category)
    {
        case "complete": display = complete; break;
        case "in_progress": display = in_progress; break;
        case "moved_away": display = moved_away; break;
    }

    return {
        flags: MessageFlags.IsComponentsV2,
        components:
        [{
            type: ComponentType.Container,
            accent_color: 0xFFFFFF,
            components:
            [
                {
                    type: ComponentType.ActionRow,
                    components:
                    [{
                        type: ComponentType.StringSelect,
                        custom_id: "project list|category",
                        placeholder: "Category?",
                        options:
                        [
                            {
                                label: "Complete",
                                value: "complete",
                                description: "Projects that have been completed.",
                                default: (category === "complete")
                            },
                            {
                                label: "In Progress",
                                value: "in_progress",
                                description: "Projects that are being actively developed.",
                                default: (category === "in_progress")
                            },
                            {
                                label: "Moved Away",
                                value: "moved_away",
                                description: "Projects that are continuing development outside of Newhome.",
                                default: (category === "moved_away")
                            }
                        ]
                    }]
                },
                {
                    type: ComponentType.TextDisplay,
                    content: display
                }
            ]
        }]
    };
}

export function project_action(body)
{
    if (body.type === InteractionType.MessageComponent)
    {
        return {
            type: InteractionResponseType.UpdateMessage,
            data: list_data(body.data.values[0])
        };
    }

    const subcommand_data = body.data.options[0];
    if (subcommand_data.name === "list")
    {
        return {
            type: InteractionResponseType.ChannelMessageWithSource,
            data: list_data("complete")
        };
    }

    switch (subcommand_data.options[0].value)
    {
        case PROJECTS.UNDERTEM: return undertem(body);
        case PROJECTS.FLOWEYTALE: return floweytale(body);
    }

    return {
        type: InteractionResponseType.ChannelMessageWithSource,
        data: { content: "That project is not implemented yet!\n-# help me" }
    };
}

export const project_command = 
{
    name: "project",
    description: "View project commands.",
    options:
    [
        {
            type: ApplicationCommandOptionType.Subcommand,
            name: "list",
            description: "List the titles of all projects.",
        },
        {
            type: ApplicationCommandOptionType.Subcommand,
            name: "info",
            description: "Get some info about a project.",

            options:
            [{
                type: ApplicationCommandOptionType.String,
                name: "name",
                description: "The name of the project.",
                required: true,
                
                choices:
                [
                    {
                        name: "Undertem",
                        value: PROJECTS.UNDERTEM
                    },
                    {
                        name: "Floweytale",
                        value: PROJECTS.FLOWEYTALE
                    }
                ]
            }]
        }
    ]
};