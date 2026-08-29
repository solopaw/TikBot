import { Client } from "discord.js";
import { setupStringSelectMenu } from "./string";
import { setupChannelSelectMenu } from "./channel";
import { setupMessageContextSelectMenu } from "./messageContext";
import { setupMentionSelectMenu } from "./mention";
import { setupRoleSelectMenu } from "./role";
import { setupUserSelectMenu } from "./user";
import { setupUserContextSelectMenu } from "./userContext";


export function setupSelectMenus(client: Client<true>) {
  setupStringSelectMenu(client);
  setupChannelSelectMenu(client);
  setupMentionSelectMenu(client);
  setupMessageContextSelectMenu(client);
  setupRoleSelectMenu(client);
  setupUserContextSelectMenu(client);
  setupUserSelectMenu(client);
}
