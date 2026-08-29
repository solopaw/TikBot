import { Client, IMessageContext } from "discord.js";
import {
  createFolderIfNotExist,
  getSelectMenuPath,
} from "../../util";
import fs from "fs";
import path from "path";
export function setupMessageContextSelectMenu(client: Client<true>) {  
    createFolderIfNotExist(getSelectMenuPath("messagecontext"));
  const foldersPath = getSelectMenuPath("messagecontext");

  const commandFiles = fs.readdirSync(foldersPath).filter((file) => {
    if (file.endsWith(".js") || file.endsWith(".ts")) {
      return true;
    }
    return false;
  });

  for (const file of commandFiles) {
    const filePath = path.join(foldersPath, file);
    const command: IMessageContext = require(filePath);

    if ("data" in command && "execute" in command) {
      const data = command.data;
      if (!data.name) return;
      client.selectMenus.messageContext.set(data.name, command);
    } else {
      console.log(
        `[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`,
      );
    }
  }
}
