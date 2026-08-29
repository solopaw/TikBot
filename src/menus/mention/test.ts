import { Awaitable, CacheType, IChannelSelectMenu, IMentionSelectMenu, MentionableSelectMenuBuilder, MentionableSelectMenuInteraction } from "discord.js";

const content: IMentionSelectMenu = {
    execute: function (interaction: MentionableSelectMenuInteraction<CacheType>): Awaitable<void> {
        ;
    },
    data: new MentionableSelectMenuBuilder()
}
export default content