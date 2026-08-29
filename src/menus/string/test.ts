import { Awaitable, CacheType, IChannelSelectMenu, IStringSelectMenu, StringSelectMenuBuilder, StringSelectMenuInteraction } from "discord.js";

const content: IStringSelectMenu = {
    execute: function (interaction: StringSelectMenuInteraction<CacheType>): Awaitable<void> {
        ;
    },
    data: new StringSelectMenuBuilder()
}
export default content