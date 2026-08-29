import {
  Awaitable,
  ISlashCommand,
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  Client,
  GuildMember,
} from "discord.js";
import { GUILD_ID, LIVE_CHAT_CHANNEL_ID, GIFTS_CHANNEL_ID } from "../../tikops";

const content: ISlashCommand = {
  async execute(interaction: ChatInputCommandInteraction) {
    const { client, guild, user } = interaction;
    if (!guild) {
      interaction.reply("You are not in a server. Please try in a server");
      return;
    }
    const guildOwner = await guild.fetchOwner();
    const guildMember: GuildMember = await guild.members.fetch({
      user: user,
    });
    if (guildMember == guildOwner) {
      clearLiveChatChannel(client);
      clearOtherEventsChannel(client);
      interaction.reply("Live");
    } else {
      interaction.reply("You don't have permission to use this command");
    }
  },
  data: new SlashCommandBuilder()
    .setName("start")
    .setDescription("when live has started"),
};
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
const { data, execute } = content;
export { data, execute };
export default content;
