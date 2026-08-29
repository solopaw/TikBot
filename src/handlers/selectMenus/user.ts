import { Client, IUserSelectMenu } from "discord.js";
import {
  createFolderIfNotExist,
  getSelectMenuPath,
} from "../../util";
import fs from "fs";
import path from "path";
export function setupUserSelectMenu(client: Client<true>) {  
    
    createFolderIfNotExist(getSelectMenuPath("user"));
  const foldersPath = getSelectMenuPath("user");

  const commandFiles = fs.readdirSync(foldersPath).filter((file) => {
    if (file.endsWith(".js") || file.endsWith(".ts")) {
      return true;
    }
    return false;
  });

  for (const file of commandFiles) {
    const filePath = path.join(foldersPath, file);
    const command: IUserSelectMenu = require(filePath);

    if ("data" in command && "execute" in command) {
      const data = command.data.data;
      if (!data.id) return;
      client.selectMenus.user.set(data.id.toString(), command);
    } else {
      console.log(
        `[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`,
      );
    }
  }
}
