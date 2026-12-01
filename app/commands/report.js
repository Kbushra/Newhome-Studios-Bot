import
{
    InteractionResponseType,
    ApplicationCommandOptionType,
    ApplicationIntegrationType,
    InteractionContextType
} from "discord-api-types/v10";

import nov2026 from "./reports/nov2026.js";
import dec2026 from "./reports/dec2026.js";

const REPORTS =
{
    NOV2026: "nov2026",
    DEC2026: "dec2026"
};

export async function report_action(body)
{
    switch (body.data.options[0].value)
    {
        case REPORTS.NOV2026: return await nov2026(body);
        case REPORTS.DEC2026: return await dec2026(body);
    }

    return {
        type: InteractionResponseType.ChannelMessageWithSource,
        data: { content: "That report is not implemented yet!\n-# help me" }
    };
}

export const report_command = 
{
    name: "report",
    description: "View one of our monthly reports.",
    integration_types: [ApplicationIntegrationType.UserInstall, ApplicationIntegrationType.GuildInstall],
    contexts: [InteractionContextType.BotDM, InteractionContextType.Guild, InteractionContextType.PrivateChannel],
    options:
    [{
        type: ApplicationCommandOptionType.String,
        name: "date",
        description: "The date of the report.",
        required: true,
        
        choices:
        [
            {
                name: "November 2026",
                value: REPORTS.NOV2026
            },
            {
                name: "December 2026",
                value: REPORTS.DEC2026
            }
        ]
    }]
};