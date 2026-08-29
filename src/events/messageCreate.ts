import { Client, Message } from "discord.js";
import { GUILD_ID, LIVE_CHAT_CHANNEL_ID, GIFTS_CHANNEL_ID } from "../tikops";

function callMessageCreate(message: Message) {
    const {client} = message
    
    if (message.channel.id == "1538164886507364382" && message.author.id == "1538415836031615087"){
        clearLiveChatChannel(client)
        clearOtherEventsChannel(client)
    }
}
async function clearLiveChatChannel(client: Client<true>) {
  const guild = client.guilds.cache.get(GUILD_ID)!;
  const channel = await guild.channels.fetch(LIVE_CHAT_CHANNEL_ID)!;
  if (!channel) return;
  if (!channel.isSendable()) return;
  channel.messages.cache.forEach((message, _key) => {
    channel.messages.delete(message);
  });
}

async function clearOtherEventsChannel(client: Client<true>) {
  const guild = client.guilds.cache.get(GUILD_ID)!;
  const channel = await guild.channels.fetch(GIFTS_CHANNEL_ID)!;
  if (!channel) return;
  if (!channel.isSendable()) return;
  channel.messages.cache.forEach((message, _key) => {
    channel.messages.delete(message);
  });
}
export default callMessageCreate;
