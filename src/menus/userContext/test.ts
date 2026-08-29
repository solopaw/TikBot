import { Awaitable, CacheType, ContextMenuCommandBuilder, IUserContextSelectMenu, UserContextMenuCommandInteraction } from "discord.js";

const content: IUserContextSelectMenu = {
    execute: function (interaction: UserContextMenuCommandInteraction<CacheType>): Awaitable<void> {
        ;
    },
    data: new ContextMenuCommandBuilder()
}
export default content