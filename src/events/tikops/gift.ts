import { Client } from "discord.js";
import { IGift } from "../../types";
import { GIFTS_CHANNEL_ID, GUILD_ID } from "../../tikops";
import { createGiftEmbed } from "../../util";

async function onGift(client: Client<boolean>, o: IGift): Promise<void> {
  const guild = client.guilds.cache.get(GUILD_ID)!;
  const channel = await guild.channels.fetch(GIFTS_CHANNEL_ID)!;
  if (!channel) return;
  if (!channel.isSendable()) return;
  const embed = createGiftEmbed(o);
  channel.send({ embeds: [embed] });
  //   console.log(o);
}
export { onGift };
