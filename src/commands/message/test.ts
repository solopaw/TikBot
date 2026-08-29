import { Awaitable, ICommand, Message } from "discord.js"

const content: ICommand = {
    execute: function (interaction: Message): Awaitable<void> {
        
    },
    data:{
        name    :""
    }
}
export default content