import "dotenv/config";
import { Client, Collection } from "discord.js";
import callReady from "./events/ready";
import callInteractionCreate from "./events/interactionCreate";
import callMessageCreate from "./events/messageCreate";

const client = new Client({
  intents: ["Guilds"],
});
client.commands = new Collection();
client.slashCommands = new Collection();
client.autoComplete = new Collection();
client.buttons = new Collection();
client.contextCommands = new Collection();
client.modalSubmit = new Collection();
client.primaryEndpoint = new Collection();
client.selectMenus = {
  channel: new Collection(),
  mention: new Collection(),
  messageContext: new Collection(),
  role: new Collection(),
  string: new Collection(),
  user: new Collection(),
  userContext: new Collection(),
};
client.on("clientReady", (readyClient) => {
  callReady(readyClient);
});
client.on("interactionCreate", (inter) => callInteractionCreate(inter));
client.on("messageCreate", (message) => callMessageCreate(message));
client.login(process.env.DISCORD_TOKEN);
