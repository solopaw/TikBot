import { Awaitable, CacheType, ContextMenuCommandBuilder, ContextMenuCommandInteraction, IChannelSelectMenu, IMessageContext } from "discord.js";

const content: IMessageContext = {
    execute: function (interaction: ContextMenuCommandInteraction<CacheType>): Awaitable<void> {
        ;
    },
    data: new ContextMenuCommandBuilder()
}
export default content