import { Client, IModalSubmit } from "discord.js";
import { readdirSync } from "fs";
import { join } from "path";
import { getBasePath } from "../util";

export function setupModals(client: Client<true>) {
  const foldersPath = getBasePath("modals");
  const modalFiles = readdirSync(foldersPath).filter((file) => {
    if (file.endsWith(".js") || file.endsWith(".ts")) {
      return true;
    }
    return false;
  });

  for (const file of modalFiles) {
    const filePath = join(foldersPath, file);
    const modal: IModalSubmit = require(filePath);

    if ("data" in modal && "execute" in modal && modal.data.data.custom_id) {
      client.modalSubmit.set(modal.data.data.custom_id, modal);
    } else {
      console.log(
        `[WARNING] The modal at ${filePath} is missing a required "data" or "execute" property.`,
      );
    }
  }
}
