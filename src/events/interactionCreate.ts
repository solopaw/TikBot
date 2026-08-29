import { Interaction } from "discord.js";
import {
  // onAutocomplete,
  onButton,
  // onChannelSelectMenu,
  onChatInputCommand,
  // onContextMenuCommand,
  // onMentionableSelectMenu,
  // onMessageContextMenuCommand,
  // onModalSubmit,
  // onPrimaryEntryPointCommand,
  // onRoleSelectMenu,
  // onStringSelectMenu,
  // onUserContextMenuCommand,
  // onUserSelectMenu,
} from "./interactionTypes";

function callInteractionCreate(interaction: Interaction) {
  if (interaction.isChatInputCommand()) {
    onChatInputCommand(interaction);
  } else if (interaction.isButton()) {
    onButton(interaction);
  }  
  // else if (interaction.isContextMenuCommand()) {
  //   onContextMenuCommand(interaction);
  // } else if (interaction.isPrimaryEntryPointCommand()) {
  //   onPrimaryEntryPointCommand(interaction);
  // } else if (interaction.isMessageContextMenuCommand()) {
  //   onMessageContextMenuCommand(interaction);
  // }  else if (interaction.isUserContextMenuCommand()) {
  //   onUserContextMenuCommand(interaction);
  // } else if (interaction.isStringSelectMenu()) {
  //   onStringSelectMenu(interaction);
  // } else if (interaction.isUserSelectMenu()) {
  //   onUserSelectMenu(interaction);
  // } else if (interaction.isRoleSelectMenu()) {
  //   onRoleSelectMenu(interaction);
  // } else if (interaction.isMentionableSelectMenu()) {
  //   onMentionableSelectMenu(interaction);
  // } else if (interaction.isChannelSelectMenu()) {
  //   onChannelSelectMenu(interaction);
  // }
}

export default callInteractionCreate;
