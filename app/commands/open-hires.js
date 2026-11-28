import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType,
    ApplicationIntegrationType,
    InteractionContextType
} from "discord-api-types/v10";
import trim_lines_start from "../trim-line-start.js";

export function open_hires_action(body)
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
                        # Open Hiring
                        <:iku_shock:1574459344215482448> Newhome is currently looking for people to join the **Social Media Team** and **Website Team**.

                        ## Social Media
                        Writer roles: Socials Post Writers, Video Scriptwriter, Video Planner
                        Artist roles: Socials Post Artist, Video Artist, Video Thumbnail Artist, Video Concept Artist
                        Musician roles: Video Musician
                        Programming roles: Video Animation Engine Programmer
                        Editor roles: Video Editor
                        Voice Actor roles: Video VA

                        ## Website Team
                        Writer roles: Website Writer
                        Artist roles: Low-res Artist, High-res Artist, Concept Artist
                        Musician roles: Website Musician
                        Programming roles: Website Programmer (React-based)
                    `)
                }]
            }]
        }
    };
}

export const open_hires_command =
{
    name: "open-hires",
    description: "Check if NHS is doing any hiring currently.",
    integration_types: [ApplicationIntegrationType.UserInstall, ApplicationIntegrationType.GuildInstall],
    contexts: [InteractionContextType.BotDM, InteractionContextType.Guild, InteractionContextType.PrivateChannel]
};