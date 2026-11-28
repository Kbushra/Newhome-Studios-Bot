import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType,
    ApplicationCommandOptionType,
    ApplicationIntegrationType,
    InteractionContextType
} from "discord-api-types/v10";
import trim_lines_start from "../trim-line-start.js";

const QUESTIONS =
{
    WHAT_TO_EXPECT: "expect",
    BENEFITS: "benefits",
    INVITE_PEOPLE: "invite_people",
    SUBMIT_PROJECTS: "submit_projects"
}

export function faq_action(body)
{
    const what_to_expect = trim_lines_start
    (`
        # What should I expect from Newhome Studios?
        We aim to keep projects active and tend to them along the way with resources for building the project, as well as a welcoming space for creators to collaborate, share their skills and help each other.
        We also try to increase our publicity and effectively promote our projects.
    `)
    const benefits = trim_lines_start
    (`
        # How does my project benefit?
        Your project benefits from being affiliated with all other projects under our name. When one fangame gets a lot of attention, it can bring people to your one as well.
        Furthermore, the existing community inside Newhome Studios can support your project with their own skills and resources.
    `);
    const invite_people = trim_lines_start
    (`
        # How do I invite other people?
        Use the #create-tickets channel on our server to create a ticket for inviting other people to NHS.
        If they're part of your team, you can simply tell us their usernames and we'll give links. Otherwise, make sure to send some of their work so we can judge whether they're fit for Newhome Studios.
    `);
    const submit_projects = trim_lines_start
    (`
        # How do I submit my own projects?
        Use the #create-tickets channel on our server to create a ticket for submitting a project.
        Make sure to send info of development and such so we can judge whether the project is a fit for Newhome Studios.
        We look for motivated leads who can make the most out of their team no matter the circumstances, as well as unique project ideas.
    `);

    let answer = "";
    switch (body.data.options[0].value)
    {
        case QUESTIONS.WHAT_TO_EXPECT: answer = what_to_expect; break;
        case QUESTIONS.BENEFITS: answer = benefits; break;
        case QUESTIONS.INVITE_PEOPLE: answer = invite_people; break;
        case QUESTIONS.SUBMIT_PROJECTS: answer = submit_projects; break;
    }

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
                    content: answer
                }]
            }]
        }
    };
}

export const faq_command =
{
    name: "faq",
    description: "See some responses for common questions.",
    integration_types: [ApplicationIntegrationType.UserInstall, ApplicationIntegrationType.GuildInstall],
    contexts: [InteractionContextType.BotDM, InteractionContextType.Guild, InteractionContextType.PrivateChannel],
    options:
    [{
        type: ApplicationCommandOptionType.String,
        name: "question",
        description: "The question to answer.",
        required: true,
        
        choices:
        [
            {
                name: "What should I expect?",
                value: QUESTIONS.WHAT_TO_EXPECT
            },
            {
                name: "How does my project benefit?",
                value: QUESTIONS.BENEFITS
            },
            {
                name: "How do I invite other people?",
                value: QUESTIONS.INVITE_PEOPLE
            },
            {
                name: "How do I submit my own projects?",
                value: QUESTIONS.SUBMIT_PROJECTS
            }
        ]
    }]
};