import { ModalSubmitInteraction } from "discord.js";

function onModalSubmit(interaction: ModalSubmitInteraction) {
  const { client } = interaction;
  const modal = client.modalSubmit.get(interaction.id);
  if (!modal) return;
  modal.execute(interaction);
}
export default onModalSubmit;
