import { ButtonInteraction } from "discord.js";

function onButton(interaction: ButtonInteraction) {
  const { client } = interaction;
  const button = client.buttons.get(interaction.id);
  if (!button) return;
  button.execute(interaction);
}
export default onButton;
