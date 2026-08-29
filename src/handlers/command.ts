import { Client, ICommand, ISlashCommand } from "discord.js";
import path from "path";
import fs from "fs";
import { getBasePath, getCommandsPath } from "../util";

export function setupSlashCommands(client: Client<true>) {
  const foldersPath = getCommandsPath("slash");
  //   const commandFolders = fs.readdirSync(foldersPath);
  //   for (const folder of commandFolders) {
  // const commandsPath = path.join(foldersPath, folder);
  const commandFiles = fs.readdirSync(foldersPath).filter((file) => {
    if (file.endsWith(".js") || file.endsWith(".ts")) {
      return true;
    }
    return false;
  });
  for (const file of commandFiles) {
    const filePath = path.join(foldersPath, file);
    const command: ISlashCommand = require(filePath);

    if ("name" in command && "execute" in command) {
      client.slashCommands.set(command.data.name, command);
    } else {
      console.log(
        `[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`,
      );
    }
  }
}
export function setupCommands(client: Client<true>) {
  const foldersPath = getCommandsPath("message");

  const commandFiles = fs.readdirSync(foldersPath).filter((file) => {
    if (file.endsWith(".js") || file.endsWith(".ts")) {
      return true;
    }
    return false;
  });
  for (const file of commandFiles) {
    const filePath = path.join(foldersPath, file);
    const command: ICommand = require(filePath);

    if ("data" in command && "execute" in command) {
      client.commands.set(command.data.name, command);
    } else {
      console.log(
        `[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`,
      );
    }
  }
}
