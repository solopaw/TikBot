import { Client, IContextCommand } from "discord.js";
import { readdirSync } from "fs";
import { join } from "path";
import { getCommandsPath } from "../util";

// export function setupContextCommands(client: Client<true>) {
//   const foldersPath = getCommandsPath("context");
//   const commandFiles = readdirSync(foldersPath).filter((file) => {
//     if (file.endsWith(".js") || file.endsWith(".ts")) {
//       return true;
//     }
//     return false;
//   });
  

//   for (const file of commandFiles) {
//     const filePath = join(foldersPath, file);
//     const command: IContextCommand = require(filePath);

//     if ("data" in command && "execute" in command) {
//       client.contextCommands.set(command.data.name, command);
//     } else {
//       console.log(
//         `[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`,
//       );
//     }
//   }
// }
