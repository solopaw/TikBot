import { CacheType, Awaitable, IContextCommand, ContextMenuCommandInteraction, ContextMenuCommandBuilder } from "discord.js"

const content: IContextCommand = {
    execute: function (interaction: ContextMenuCommandInteraction<CacheType>): Awaitable<void> {
        
    },
    data: new ContextMenuCommandBuilder()
}
export default content