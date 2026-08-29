import { Client, EmbedBuilder } from "discord.js";
import { IComment } from "../../types";
import { GUILD_ID, LIVE_CHAT_CHANNEL_ID } from "../../tikops";

export async function onComment(
  client: Client<true>,
  o: IComment,
): Promise<void> {
  
  const guild = client.guilds.cache.get(GUILD_ID)!;
  const channel = await guild.channels.fetch(LIVE_CHAT_CHANNEL_ID)!;
  if (!channel) return;
  if (!channel.isSendable()) return;
  if (o.data.is_moderator) {
    const moderatorEmoji = guild.emojis.cache.find((emoji)=>emoji.name == "mod")

    channel.send(
      `${o.data.display_name} ${moderatorEmoji} : ${o.data.comment}`,
    );
  } else {
    channel.send(`${o.data.display_name} : ${o.data.comment}`);
  }
  console.log(o);
}
