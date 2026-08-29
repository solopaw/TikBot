import { CacheType, Awaitable, IModalSubmit, ModalSubmitInteraction, ModalBuilder } from "discord.js"

const content: IModalSubmit = {
    execute: function (interaction: ModalSubmitInteraction<CacheType>): Awaitable<void> {
        
    },
    data: new ModalBuilder()
}
export default content