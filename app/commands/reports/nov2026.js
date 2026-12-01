import
{
    MessageFlags,
    ComponentType,
    InteractionResponseType
} from "discord-api-types/v10";
import { form_add_file } from "../../utils.js";
import { configDotenv } from "dotenv";
configDotenv();

export default async function nov2026(body)
{
    let data = new FormData();
    data.append("payload_json", JSON.stringify
    ({
        type: InteractionResponseType.ChannelMessageWithSource,
        data:
        {
            content: "<:iku_thumbs_up:1574459351240806430> November 2026 report attached! Particular assets from the report also shown.",
            attachments:
            [
                {
                    id: 0,
                    filename: "report.md",
                    description: "The report for November 2026"
                },
                {
                    id: 1,
                    filename: "beyonddream.png",
                    description: "Beyonddream's poster"
                },
                {
                    id: 2,
                    filename: "ch6-remedy.png",
                    description: "Chapter 6 Remedy's area concept"
                },
                {
                    id: 3,
                    filename: "ktp.png",
                    description: "Key to Patience's starting area"
                },
                {
                    id: 4,
                    filename: "project-noir.png",
                    description: "Project Noir's beast"
                },
                {
                    id: 5,
                    filename: "rb-storyshift.png",
                    description: "RB! Storyshift's snowbell entrance"
                },
                {
                    id: 6,
                    filename: "storyshift-overture.png",
                    description: "Storyshift Overture's save"
                },
                {
                    id: 7,
                    filename: "ut-fractured.mp4",
                    description: "UT Fractured's combat"
                },
                {
                    id: 8,
                    filename: "ut-new-legend.png",
                    description: "UT New Legend's poster"
                },
                {
                    id: 9,
                    filename: "wait-for-me.png",
                    description: "Wait for Me's Day design sheet"
                }
            ]
        }
    }));
    
    const path = "public/assets/reports/nov2026";
    form_add_file(data, 0, path, "report.md");
    form_add_file(data, 1, path, "beyonddream.png");
    form_add_file(data, 2, path, "ch6-remedy.png");
    form_add_file(data, 3, path, "ktp.png");
    form_add_file(data, 4, path, "project-noir.png");
    form_add_file(data, 5, path, "rb-storyshift.png");
    form_add_file(data, 6, path, "storyshift-overture.png");
    form_add_file(data, 7, path, "ut-fractured.mp4");
    form_add_file(data, 8, path, "ut-new-legend.png");
    form_add_file(data, 9, path, "wait-for-me.png");

    await fetch(`https://discord.com/api/v10/interactions/${body.id}/${body.token}/callback`, { method: "POST", body: data });
    return {};
}