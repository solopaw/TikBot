import { ChatInputCommandInteraction } from "discord.js";

function onChatInputCommand(interaction: ChatInputCommandInteraction) {
  const { client } = interaction;
  const command = client.slashCommands.get(interaction.id);
  if (!command) return;
  command.execute(interaction);
}
export default onChatInputCommand;
