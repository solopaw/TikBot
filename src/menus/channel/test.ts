import { Awaitable, CacheType, ChannelSelectMenuBuilder, ChannelSelectMenuInteraction, IChannelSelectMenu } from "discord.js";

const content: IChannelSelectMenu = {
    execute: function (interaction: ChannelSelectMenuInteraction<CacheType>): Awaitable<void> {
      
    },
    data: new ChannelSelectMenuBuilder()
}
export default content