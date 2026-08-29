import { Awaitable, CacheType, IChannelSelectMenu, IUserContextSelectMenu, IUserSelectMenu, UserSelectMenuBuilder, UserSelectMenuInteraction } from "discord.js";

const content: IUserSelectMenu = {
    execute: function (interaction: UserSelectMenuInteraction<CacheType>): Awaitable<void> {
        ;
    },
    data: new UserSelectMenuBuilder()
}
export default content