import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType,
    ApplicationCommandOptionType,
    InteractionType,
    ApplicationIntegrationType,
    InteractionContextType
} from "discord-api-types/v10";

import herald_of_giygas from "./projects/complete/herald-of-giygas.js";
import ut_alternate from "./projects/complete/ut-alternate.js";

import dr_uzumaki from "./projects/moved-away/dr-uzumaki.js";
import unizones_distrust from "./projects/moved-away/unizones-distrust.js";
import ut_plus from "./projects/moved-away/ut-plus.js";

import beyonddream from "./projects/in-progress/beyonddream.js";
import ch6_remedy from "./projects/in-progress/ch6-remedy.js";
import drp_legend from "./projects/in-progress/drp-legend.js";
import dusttale from "./projects/in-progress/dusttale.js";
import floweytale from "./projects/in-progress/floweytale.js";
import fnaf_uts from "./projects/in-progress/fnaf-uts.js";
import fountaintale from "./projects/in-progress/fountaintale.js";
import ktp from "./projects/in-progress/ktp.js";
import lacrimosa from "./projects/in-progress/lacrimosa.js";
import poltergeist from "./projects/in-progress/poltergeist.js";
import product_ruin from "./projects/in-progress/product-ruin.js";
import project_noir from "./projects/in-progress/project-noir.js";
import rb_storyshift from "./projects/in-progress/rb-storyshift.js";
import storyshift_overture from "./projects/in-progress/storyshift-overture.js";
import under_blue_skies from "./projects/in-progress/under-blue-skies.js";
import undertem from "./projects/in-progress/undertem.js";
import ut_fighing_spirit from "./projects/in-progress/ut-fighting-spirit.js";
import ut_fractured from "./projects/in-progress/ut-fractured.js";
import ut_new_legend from "./projects/in-progress/ut-new-legend.js";
import ut_purple from "./projects/in-progress/ut-purple.js";
import wait_for_me from "./projects/in-progress/wait-for-me.js";

import { trim_lines_start } from "../utils.js";

const PROJECTS =
{
    HERALD_OF_GIYGAS: "herald_of_giygas",
    UT_ALTERNATE: "undertale_alternate",
    
    DR_UZUMAKI: "deltarune_uzumaki",
    UT_PLUS: "undertale_plus",
    UNIZONES_DISTRUST: "unizones_distrust",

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
    const moved_away = trim_lines_start
    (`
        # PROJECTS MOVED AWAY
        - Deltarune Uzumaki
        - Undertale Plus
        - Unizone's Distrust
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
    
    let display = complete;
    switch (category)
    {
        case "complete": display = complete; break;
        case "moved_away": display = moved_away; break;
        case "in_progress": display = in_progress; break;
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
                                label: "Moved Away",
                                value: "moved_away",
                                description: "Projects that are continuing development outside of Newhome.",
                                default: (category === "moved_away")
                            },
                            {
                                label: "In Progress",
                                value: "in_progress",
                                description: "Projects that are being actively developed.",
                                default: (category === "in_progress")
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

    ////////////////////////////////////////////////////////

    const category = subcommand_data.options[0];
    if (category.name === "complete")
    {
        switch (category.options[0].value)
        {
            case PROJECTS.HERALD_OF_GIYGAS: return herald_of_giygas(body);
            case PROJECTS.UT_ALTERNATE: return ut_alternate(body);
        }
    }

    if (category.name === "moved_away")
    {
        switch (category.options[0].value)
        {
            case PROJECTS.DR_UZUMAKI: return dr_uzumaki(body);
            case PROJECTS.UNIZONES_DISTRUST: return unizones_distrust(body);
            case PROJECTS.UT_PLUS: return ut_plus(body);
        }
    }

    switch (category.options[0].value)
    {
        case PROJECTS.BEYONDDREAM: return beyonddream(body);
        case PROJECTS.CH6_REMEDY: return ch6_remedy(body);
        case PROJECTS.DRP_LEGEND: return drp_legend(body);
        case PROJECTS.DUSTTALE: return dusttale(body);
        case PROJECTS.FLOWEYTALE: return floweytale(body);
        case PROJECTS.FNAF_UTS: return fnaf_uts(body);
        case PROJECTS.FOUNTAINTALE: return fountaintale(body);
        case PROJECTS.KTP: return ktp(body);
        case PROJECTS.LACRIMOSA: return lacrimosa(body);
        case PROJECTS.POLTERGEIST: return poltergeist(body);
        case PROJECTS.PRODUCT_RUIN: return product_ruin(body);
        case PROJECTS.PROJECT_NOIR: return project_noir(body);
        case PROJECTS.RB_STORYSHIFT: return rb_storyshift(body);
        case PROJECTS.STORYSHIFT_OVERTURE: return storyshift_overture(body);
        case PROJECTS.UNDER_BLUE_SKIES: return under_blue_skies(body);
        case PROJECTS.UNDERTEM: return undertem(body);
        case PROJECTS.UT_FIGHTING_SPIRIT: return ut_fighing_spirit(body);
        case PROJECTS.UT_FRACTURED: return ut_fractured(body);
        case PROJECTS.UT_NEW_LEGEND: return ut_new_legend(body);
        case PROJECTS.UT_PURPLE: return ut_purple(body);
        case PROJECTS.WAIT_FOR_ME: return wait_for_me(body);
    }

    return {
        type: InteractionResponseType.ChannelMessageWithSource,
        data: { content: "That project is not implemented yet!\n-# help me" }
    };
}

export const project_command = 
{
    name: "project",
    description: "List project titles, or specific project info.",
    integration_types: [ApplicationIntegrationType.UserInstall, ApplicationIntegrationType.GuildInstall],
    contexts: [InteractionContextType.BotDM, InteractionContextType.Guild, InteractionContextType.PrivateChannel],
    options:
    [
        {
            type: ApplicationCommandOptionType.Subcommand,
            name: "list",
            description: "List the titles of all projects.",
        },
        {
            type: ApplicationCommandOptionType.SubcommandGroup,
            name: "info",
            description: "Get some info about a project.",

            options:
            [
                {
                    type: ApplicationCommandOptionType.Subcommand,
                    name: "complete",
                    description: "Get some info about complete projects.",

                    options:
                    [{
                        type: ApplicationCommandOptionType.String,
                        name: "name",
                        description: "The name of the project.",
                        required: true,
                        
                        choices:
                        [
                            {
                                name: "Herald of Giygas",
                                value: PROJECTS.HERALD_OF_GIYGAS
                            },
                            {
                                name: "Undertale Alternate",
                                value: PROJECTS.UT_ALTERNATE
                            }
                        ]
                    }]
                },
                {
                    type: ApplicationCommandOptionType.Subcommand,
                    name: "moved_away",
                    description: "Get some info about projects that left NHS mid-development.",

                    options:
                    [{
                        type: ApplicationCommandOptionType.String,
                        name: "name",
                        description: "The name of the project.",
                        required: true,
                        
                        choices:
                        [
                            {
                                name: "Deltarune Uzumaki",
                                value: PROJECTS.DR_UZUMAKI
                            },
                            {
                                name: "Unizone's Distrust",
                                value: PROJECTS.UNIZONES_DISTRUST
                            },
                            {
                                name: "Undertale Plus",
                                value: PROJECTS.UT_PLUS
                            }
                        ]
                    }]
                },
                {
                    type: ApplicationCommandOptionType.Subcommand,
                    name: "in_progress",
                    description: "Get some info about projects in progress.",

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
                                name: "Floweytale",
                                value: PROJECTS.FLOWEYTALE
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
                                name: "Key to Patience",
                                value: PROJECTS.KTP
                            },
                            {
                                name: "Lacrimosa",
                                value: PROJECTS.LACRIMOSA
                            },
                            {
                                name: "Poltergeist",
                                value: PROJECTS.POLTERGEIST
                            },
                            {
                                name: "Product Ruin",
                                value: PROJECTS.PRODUCT_RUIN
                            },
                            {
                                name: "Project Noir",
                                value: PROJECTS.PROJECT_NOIR
                            },
                            {
                                name: "RB! Storyshift",
                                value: PROJECTS.RB_STORYSHIFT
                            },
                            {
                                name: "Storyshift Overture",
                                value: PROJECTS.STORYSHIFT_OVERTURE
                            },
                            {
                                name: "Under Blue Skies",
                                value: PROJECTS.UNDER_BLUE_SKIES
                            },
                            {
                                name: "Undertem",
                                value: PROJECTS.UNDERTEM
                            },
                            {
                                name: "Undertale Fighting Spirit",
                                value: PROJECTS.UT_FIGHTING_SPIRIT
                            },
                            {
                                name: "Undertale Fractured",
                                value: PROJECTS.UT_FRACTURED
                            },
                            {
                                name: "Undertale New Legend",
                                value: PROJECTS.UT_NEW_LEGEND
                            },
                            {
                                name: "Undertale Purple",
                                value: PROJECTS.UT_PURPLE
                            },
                            {
                                name: "Wait for Me",
                                value: PROJECTS.WAIT_FOR_ME
                            }
                        ]
                    }]
                }
            ]
        }
    ]
};