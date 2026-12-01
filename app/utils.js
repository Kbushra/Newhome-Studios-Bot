import fs from "fs";
import path from "path";

export function trim_lines_start(str) { return str.replace(/^[ \t]+/gm, ""); }

export function form_add_file(form, index, folder, file, is_text)
{
    const _path = path.join(process.cwd(), ...folder.split("/"), file);
    const _file = fs.readFileSync(_path, is_text ? "utf8" : null);
    form.append(`files[${index}]`, new Blob([_file]), file);

    return form;
}