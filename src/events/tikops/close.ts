import { Client } from "discord.js";
import { GIFTS_CHANNEL_ID, GUILD_ID, LIVE_CHAT_CHANNEL_ID } from "../../tikops";

export function onClose(c: Client<true>) {
  clearLiveChatChannel(c);
  clearOtherEventsChannel(c);
}
async function clearLiveChatChannel(client: Client<true>) {
  const guild = client.guilds.cache.get(GUILD_ID)!;
  const channel = await guild.channels.fetch(LIVE_CHAT_CHANNEL_ID)!;
  if (!channel) return;
  if (!channel.isSendable()) return;
  channel.messages.cache.forEach((message, key) => {
    channel.messages.delete(message);
  });
}

async function clearOtherEventsChannel(client: Client<true>) {
  const guild = client.guilds.cache.get(GUILD_ID)!;
  const channel = await guild.channels.fetch(GIFTS_CHANNEL_ID)!;
  if (!channel) return;
  if (!channel.isSendable()) return;
  channel.messages.cache.forEach((message, key) => {
    channel.messages.delete(message);
  });
}
