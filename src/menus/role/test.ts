import { Awaitable, CacheType, IChannelSelectMenu, IRoleSelectMenu, RoleSelectMenuBuilder, RoleSelectMenuInteraction } from "discord.js";

const content: IRoleSelectMenu = {
    execute: function (interaction: RoleSelectMenuInteraction<CacheType>): Awaitable<void> {
        ;
    },
    data: new RoleSelectMenuBuilder()
}
export default content