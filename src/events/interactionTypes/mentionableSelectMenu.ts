import { MentionableSelectMenuInteraction } from "discord.js";

function onMentionableSelectMenu(
  interaction: MentionableSelectMenuInteraction,
) {
  const { client } = interaction;
  const menu = client.selectMenus.mention.get(interaction.id);
  if (!menu) return;
  menu.execute(interaction);
}
export default onMentionableSelectMenu;
