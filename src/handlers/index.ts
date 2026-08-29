import { Client } from "discord.js";
import { setupCommands, setupSlashCommands } from "./command";
import { setupButtons } from "./button";

export function setupInteractions(client: Client<true>) {
  setupCommands(client);
  setupSlashCommands(client);
  setupButtons(client);
  // setupAutocompleteCommands(client);
  // setupContextCommands(client);
  // setupModals(client);
  // setupPrimaryEndpoints(client);
  // setupSelectMenus(client);
}
