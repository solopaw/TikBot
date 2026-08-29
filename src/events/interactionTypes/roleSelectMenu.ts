import { RoleSelectMenuInteraction } from "discord.js";

function onRoleSelectMenu(interaction: RoleSelectMenuInteraction) {
  const { client } = interaction;
  const menu = client.selectMenus.role.get(interaction.id);
  if (!menu) return;
  menu.execute(interaction);
}
export default onRoleSelectMenu;
