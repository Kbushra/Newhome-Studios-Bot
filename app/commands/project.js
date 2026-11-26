import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType,
    ApplicationCommandOptionType,
    InteractionType
} from "discord-api-types/v10";

import beyonddream from "./projects/beyonddream.js";
import ch6_remedy from "./projects/ch6-remedy.js";
import drp_legend from "./projects/drp-legend.js";
import dusttale from "./projects/dusttale.js";
import floweytale from "./projects/floweytale.js";
import fnaf_uts from "./projects/fnaf-uts.js";
import fountaintale from "./projects/fountaintale.js";
import undertem from "./projects/undertem.js";

import trim_lines_start from "../trim-line-start.js";

const PROJECTS =
{
    RB_STORYSHIFT: "rb_storyshift",
    FLOWEYTALE: "floweytale",
    FOUNTAINTALE: "fountaintale",
    DRP_LEGEND: "drp_the_legend",
    UT_NEW_LEGEND: "ut_new_legend",
    LACRIMOSA: "lacrimosa",
    POLTERGEIST: "poltergeist",
    UT_FRACTURED: "ut_fractured",
    KTP: "key_to_patience",
    CH6_REMEDY: "ch6_remedy",
    FNAF_UTS: "fnaf_under_the_stage",
    UNDERTEM: "undertem",
    DUSTTALE: "core_dusttale",
    STORYSHIFT_OVERTURE: "storyshift_overture",
    PRODUCT_RUIN: "product_ruin",
    PROJECT_NOIR: "project_noir",
    UT_FIGHTING_SPIRIT: "ut_fighting_spirit",
    UNDER_BLUE_SKIES: "under_blue_skies",
    BEYONDDREAM: "beyonddream",
    WAIT_FOR_ME: "wait_for_me",
    UT_PURPLE: "ut_purple"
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
        case PROJECTS.BEYONDDREAM: return beyonddream(body);
        case PROJECTS.CH6_REMEDY: return ch6_remedy(body);
        case PROJECTS.DRP_LEGEND: return drp_legend(body);
        case PROJECTS.DUSTTALE: return dusttale(body);
        case PROJECTS.FLOWEYTALE: return floweytale(body);
        case PROJECTS.FNAF_UTS: return fnaf_uts(body);
        case PROJECTS.FOUNTAINTALE: return fountaintale(body);
        case PROJECTS.UNDERTEM: return undertem(body);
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
                        name: "Beyonddream",
                        value: PROJECTS.BEYONDDREAM
                    },
                    {
                        name: "Chapter 6 Remedy",
                        value: PROJECTS.CH6_REMEDY
                    },
                    {
                        name: "Deltarune RP: The Legend",
                        value: PROJECTS.DRP_LEGEND
                    },
                    {
                        name: "Dusttale",
                        value: PROJECTS.DUSTTALE
                    },
                    {
                        name: "FNAF: Under the Stage",
                        value: PROJECTS.FNAF_UTS
                    },
                    {
                        name: "Fountaintale",
                        value: PROJECTS.FOUNTAINTALE
                    },
                    {
                        name: "Floweytale",
                        value: PROJECTS.FLOWEYTALE
                    },
                    {
                        name: "Undertem",
                        value: PROJECTS.UNDERTEM
                    }
                ]
            }]
        }
    ]
};