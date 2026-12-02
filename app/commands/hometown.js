import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType,
    ApplicationIntegrationType,
    InteractionContextType
} from "discord-api-types/v10";
import { trim_lines_start } from "../utils.js";

export function hometown_action(body)
{
    const image_url = "https://newhome-studios-bot.vercel.app/assets";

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
                [
                    {
                        type: ComponentType.TextDisplay,
                        content: trim_lines_start
                        (`
                            # Introducing: Hometown!
                            Iku is looking for some of YOUR projects to be featured in our new series! She'll be very excited to find you there...

                            # What IS Hometown?
                            To further improve how we help projects, we are starting up a new series similar to Underevent, but centred around YOU instead.
                            Iku will be showcasing some of your projects in her unique home, and make sure to provide you with the publicity you deserve!

                            You can join Hometown's Discord server and send a ticket to apply, or just chat a bit and wait until your project is prepared to sign up:
                            https://discord.gg/9qFx43sUUs
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [{ media: { url: `${image_url}/sign-up.png` }, description: "Iku Sign-Up" }]
                    }
                ]
            }]
        }
    };
}

export const hometown_command =
{
    name: "hometown",
    description: "Get some info about Hometown.",
    integration_types: [ApplicationIntegrationType.UserInstall, ApplicationIntegrationType.GuildInstall],
    contexts: [InteractionContextType.BotDM, InteractionContextType.Guild, InteractionContextType.PrivateChannel]
};