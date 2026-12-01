import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import { form_add_file } from "../../utils.js";
import { configDotenv } from "dotenv";
configDotenv();

export default async function dec2026(body)
{
    let data = new FormData();
    data.append("payload_json", JSON.stringify
    ({
        type: InteractionResponseType.ChannelMessageWithSource,
        data:
        {
            content: "<:iku_thumbs_up:1574459351240806430> December 2026 report attached! Particular assets from the report also shown.",
            attachments:
            [
                {
                    id: 0,
                    filename: "report.md",
                    description: "The report for December 2026"
                },
                {
                    id: 1,
                    filename: "beyonddream.webp",
                    description: "Beyonddream's Asgore faces"
                },
                {
                    id: 2,
                    filename: "floweytale.webp",
                    description: "Floweytale's newsletter art"
                },
                {
                    id: 3,
                    filename: "lacrimosa.png",
                    description: "Lacrimosa's Toriel battle concept"
                },
                {
                    id: 4,
                    filename: "poltergeist.jpg",
                    description: "Poltergeist's Ashbloom"
                },
                {
                    id: 5,
                    filename: "rb-storyshift.png",
                    description: "RB! Storyshift and a sneaky fox"
                },
                {
                    id: 6,
                    filename: "under-blue-skies.mp4",
                    description: "Under Blue Skies' dialogue test"
                },
                {
                    id: 7,
                    filename: "undertem.png",
                    description: "Undertem's banner"
                },
                {
                    id: 8,
                    filename: "ut-fractured.webp",
                    description: "UT Fractured's devlog art"
                },
                {
                    id: 9,
                    filename: "ut-new-legend.png",
                    description: "UT New Legend's new entrance"
                }
            ]
        }
    }));
    
    const path = "public/assets/reports/dec2026";
    form_add_file(data, 0, path, "report.md");
    form_add_file(data, 1, path, "beyonddream.webp");
    form_add_file(data, 2, path, "floweytale.webp");
    form_add_file(data, 3, path, "lacrimosa.png");
    form_add_file(data, 4, path, "poltergeist.jpg");
    form_add_file(data, 5, path, "rb-storyshift.png");
    form_add_file(data, 6, path, "under-blue-skies.mp4");
    form_add_file(data, 7, path, "undertem.png");
    form_add_file(data, 8, path, "ut-fractured.webp");
    form_add_file(data, 9, path, "ut-new-legend.webp");

    await fetch(`https://discord.com/api/v10/interactions/${body.id}/${body.token}/callback`, { method: "POST", body: data });
    return {};
}