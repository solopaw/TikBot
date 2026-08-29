import { Client, IButton } from "discord.js";
import path from "path";
import fs from "fs";
import { getBasePath } from "../util";

export function setupButtons(client: Client<true>) {
  const foldersPath = getBasePath("buttons");
  
  const buttonFiles = fs.readdirSync(foldersPath).filter((file) => {
    if (file.endsWith(".js") || file.endsWith(".ts")) {
      return true;
    }
    return false;
  });
  for (const file of buttonFiles) {
    const filePath = path.join(foldersPath, file);
    const button: IButton = require(filePath);

    if ("data" in button && "execute" in button) {
      client.buttons.set(button.data.custom_id, button);
    } else {
      console.log(
        `[WARNING] The button at ${filePath} is missing a required "data" or "execute" property.`,
      );
    }
  }
 
}
