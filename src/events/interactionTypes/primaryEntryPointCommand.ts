import { PrimaryEntryPointCommandInteraction } from "discord.js";

function onPrimaryEntryPointCommand(
  interaction: PrimaryEntryPointCommandInteraction,
) {
  const { client } = interaction;
  const ep = client.primaryEndpoint.get(interaction.id);
  if (!ep) return;
  ep.execute(interaction);
}
export default onPrimaryEntryPointCommand;
