import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType,
    ApplicationCommandOptionType
} from "discord-api-types/v10";

import undertem from "./projects/undertem.js";
import floweytale from "./projects/floweytale.js";
import trim_lines_start from "../trim-line-start.js";

const PROJECTS =
{
    UNDERTEM: "undertem",
    FLOWEYTALE: "floweytale"
};

export function project_action(data)
{
    data = data.options[0];
    if (data.name == "list")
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
                            # COMPLETE
                            - Herald of Giygas
                            - Undertale Alternate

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
                            
                            # PROJECTS MOVED AWAY
                            - Deltarune Uzumaki
                            - Undertale Plus
                            - Unizone's Distrust
                        `)
                    }]
                }]
            }
        };
    }

    switch (data.options[0].value)
    {
        case PROJECTS.UNDERTEM: return undertem(data);
        case PROJECTS.FLOWEYTALE: return floweytale(data);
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