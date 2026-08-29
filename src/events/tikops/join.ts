import { Client } from "discord.js";
import { IJoin } from "../../types";
import { GUILD_ID, GIFTS_CHANNEL_ID } from "../../tikops";
import { createUserJoinEmbed } from "../../util";

export async function onJoin(client: Client<true>, o: IJoin): Promise<void> {
  const guild = client.guilds.cache.get(GUILD_ID)!;
  const channel = await guild.channels.fetch(GIFTS_CHANNEL_ID)!;
  if (!channel) return;
  if (!channel.isSendable()) return;
  const embed = createUserJoinEmbed(o)

  channel.send({
    embeds:[embed]
  })
}


