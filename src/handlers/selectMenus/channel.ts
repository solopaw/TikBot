import { Client, IChannelSelectMenu } from "discord.js";
import { createFolderIfNotExist, getSelectMenuPath } from "../../util";
import fs from "fs";
import path from "path";
export function setupChannelSelectMenu(client: Client<true>) {
 
  createFolderIfNotExist(getSelectMenuPath("channel"))
   const foldersPath = getSelectMenuPath("channel");
  const commandFiles = fs.readdirSync(foldersPath).filter((file) => {
    if (file.endsWith(".js") || file.endsWith(".ts")) {
      return true;
    }
    return false;
  });

  for (const file of commandFiles) {
    const filePath = path.join(foldersPath, file);
    const command: IChannelSelectMenu = require(filePath);

    if ("data" in command && "execute" in command) {
      const data = command.data.data;
      if (!data.id) return;
      client.selectMenus.channel.set(
        // data.id.toChannel()
      ""
      , command);
    } else {
      console.log(
        `[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`,
      );
    }
  }
}
