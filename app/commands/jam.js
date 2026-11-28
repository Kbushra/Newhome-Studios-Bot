import
{
    InteractionResponseType,
    ApplicationCommandOptionType,
    ApplicationIntegrationType,
    InteractionContextType
} from "discord-api-types/v10";

import autumn2026 from "./jams/autumn2026.js";

const JAMS =
{
    AUTUMN2026: "autumn2026"
};

export function jam_action(body)
{
    switch (body.data.options[0].value)
    {
        case JAMS.AUTUMN2026: return autumn2026(body);
    }

    return {
        type: InteractionResponseType.ChannelMessageWithSource,
        data: { content: "That jam is not implemented yet!\n-# help me" }
    };
}

export const jam_command = 
{
    name: "jam",
    description: "Get some info about a jam that Newhome hosted.",
    integration_types: [ApplicationIntegrationType.UserInstall, ApplicationIntegrationType.GuildInstall],
    contexts: [InteractionContextType.BotDM, InteractionContextType.Guild, InteractionContextType.PrivateChannel],
    options:
    [{
        type: ApplicationCommandOptionType.String,
        name: "date",
        description: "The date of the jam.",
        required: true,
        
        choices:
        [
            {
                name: "Autumn 2026",
                value: JAMS.AUTUMN2026
            }
        ]
    }]
};