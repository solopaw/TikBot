import {
  APIButtonComponentWithCustomId,
  Awaitable,
  Collection,
  ContextMenuCommandBuilder,
  SlashCommandOptionsOnlyBuilder,
} from "discord.js";
import { TikOpsKit } from "./TikOpsKit";
declare module "discord.js" {
  interface Client {
    tikops: TikOpsKit;
    commands: Collection<string, ICommand>;
    autoComplete: Collection<string, IAutocompleteCommand>;
    slashCommands: Collection<string, ISlashCommand>;
    buttons: Collection<string, IButton>;
    contextCommands: Collection<string, IContextCommand>;
    modalSubmit: Collection<string, IModalSubmit>;
    primaryEndpoint: Collection<string, IPrimaryEndpoint>;
    selectMenus: {
      messageContext: Collection<string, IMessageContext>;
      mention: Collection<string, IMentionSelectMenu>;
      role: Collection<string, IRoleSelectMenu>;
      user: Collection<string, IUserSelectMenu>;
      userContext: Collection<string, IUserContextSelectMenu>;
      string: Collection<string, IStringSelectMenu>;
      channel: Collection<string, IChannelSelectMenu>;
    };
  }
  interface ICommand {
    execute(interaction: Message): Awaitable<void>;
    data: {
      name: string;
    };
  }
  interface ISlashCommand {
    execute(
      interaction: ChatInputCommandInteraction,
    ): Awaitable<void>;
    data: SlashCommandOptionsOnlyBuilder;
  }
  interface IButton {
    execute(interaction: ButtonInteraction): Awaitable<void>;
    data: APIButtonComponentWithCustomId;
  }
  interface IContextCommand {
    execute(
      interaction: ContextMenuCommandInteraction,
    ): Awaitable<void>;
    data: ContextMenuCommandBuilder;
  }
  interface IMentionSelectMenu {
    execute(
      interaction: MentionableSelectMenuInteraction,
    ): Awaitable<void>;
    data: MentionableSelectMenuBuilder;
  }
  interface IMessageContext {
    execute(
      interaction: ContextMenuCommandInteraction,
    ): Awaitable<void>;
    data: ContextMenuCommandBuilder;
  }
  interface IAutocompleteCommand {
    execute(interaction: AutocompleteInteraction): Awaitable<void>;
    data: SlashCommandOptionsOnlyBuilder;
  }
  interface IStringSelectMenu {
    execute(
      interaction: StringSelectMenuInteraction,
    ): Awaitable<void>;
    data: StringSelectMenuBuilder;
  }
  interface IUserSelectMenu {
    execute(interaction: UserSelectMenuInteraction): Awaitable<void>;
    data: UserSelectMenuBuilder;
  }
  interface IModalSubmit {
    execute(interaction: ModalSubmitInteraction): Awaitable<void>;
    data: ModalBuilder;
  }
  interface IPrimaryEndpoint {
    execute(
      interaction: PrimaryEntryPointCommandInteraction,
    ): Awaitable<void>;
    data: PrimaryEntryPointCommandData;
  }
  interface IUserContextSelectMenu {
    execute(
      interaction: UserContextMenuCommandInteraction,
    ): Awaitable<void>;
    data: ContextMenuCommandBuilder;
  }
  interface IRoleSelectMenu {
    execute(interaction: RoleSelectMenuInteraction): Awaitable<void>;
    data: RoleSelectMenuBuilder;
  }
  interface IChannelSelectMenu {
    execute(
      interaction: ChannelSelectMenuInteraction,
    ): Awaitable<void>;
    data: ChannelSelectMenuBuilder;
  }
}
