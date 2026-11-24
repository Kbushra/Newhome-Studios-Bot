import
{
    InteractionResponseType,
    ApplicationCommandOptionType
} from "discord-api-types/v10";

import Undertem from "./projects/undertem.js";
import Floweytale from "./projects/floweytale.js";

const PROJECTS =
{
    UNDERTEM: "undertem",
    FLOWEYTALE: "floweytale"
};

export function projects_action(data)
{
    switch (data.options[0].value)
    {
        case PROJECTS.UNDERTEM: return Undertem(data);
        case PROJECTS.FLOWEYTALE: return Floweytale(data);
    }

    return {
        type: InteractionResponseType.ChannelMessageWithSource,
        data: { content: "That project is not implemented yet!\n~# help me" }
    };
}

export const projects_command = 
{
    name: "project",
    description: "Get some info about an affiliated project.",
    options:
    [
        {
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
        }
    ]
};