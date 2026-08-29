import { Client } from "discord.js";
import { IChest } from "../../types";
import { createChestEmbed } from "../../util";
import { GUILD_ID, GIFTS_CHANNEL_ID } from "../../tikops";

export async function onChest(client: Client<true>, o: IChest): Promise<void> {
    const guild = client.guilds.cache.get(GUILD_ID)!;
  const channel = await guild.channels.fetch(GIFTS_CHANNEL_ID)!;
  if (!channel) return;
  if (!channel.isSendable()) return;
  const embed = createChestEmbed(o)
  channel.send(
   {embeds:[embed]}
  );

    
}
