import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType,
    ApplicationIntegrationType,
    InteractionContextType
} from "discord-api-types/v10";
import trim_lines_start from "../trim-line-start.js";

export function info_action(body)
{
    const image_url = "https://newhome-studios-bot.vercel.app/assets";
    const wave_media =
    {
        media:
        {
            url: `${image_url}/wave.png`,
            width: 320,
            height: 320,
            content_type: "image/png",
        },
        description: "Iku Wave"
    };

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
                            # Newhome Studios
                            Youtube: https://www.youtube.com/@NewhomeStudios
                            Discord: https://discord.gg/ZmUPheWcs2
                            Bluesky: https://bsky.app/profile/newhomestudios.bsky.social
                            Twitter: https://x.com/NewhomeStudios/

                            <:iku_wave:1574459353430229174> We are a collective of UTDR creators who are willing to assist each other with their ambitions.
                            Our Discord server provides resources on different skills, and strives to harbour a friendly community.
                            If you would like to join Newhome, whether to partner a project, be hired into staff or look for new projects, you can create a ticket on the server to have your request reviewed.

                            Questions about us? Email \`newhomesocials@gmail.com\`.
                        `)
                    },
                    {
                        type: ComponentType.MediaGallery,
                        items: [wave_media]
                    }
                ]
            }]
        }
    };
}

export const info_command =
{
    name: "info",
    description: "Get some info about Newhome Studios.",
    integration_types: [ApplicationIntegrationType.UserInstall, ApplicationIntegrationType.GuildInstall],
    contexts: [InteractionContextType.BotDM, InteractionContextType.Guild, InteractionContextType.PrivateChannel]
};