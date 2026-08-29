import { Client, IUserContextSelectMenu } from "discord.js";
import {
  createFolderIfNotExist,
  getSelectMenuPath,
} from "../../util";
import fs from "fs";
import path from "path";
export function setupUserContextSelectMenu(client: Client<true>) {
  
  createFolderIfNotExist(getSelectMenuPath("userContext"));
  const foldersPath = getSelectMenuPath("userContext");
  const commandFiles = fs.readdirSync(foldersPath).filter((file) => {
    if (file.endsWith(".js") || file.endsWith(".ts")) {
      return true;
    }
    return false;
  });

  for (const file of commandFiles) {
    const filePath = path.join(foldersPath, file);
    const command: IUserContextSelectMenu = require(filePath);

    if ("data" in command && "execute" in command) {
      const data = command.data;
      if (!data.name) return;
      client.selectMenus.userContext.set(data.name.toString(), command);
    } else {
      console.log(
        `[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`,
      );
    }
  }
}
