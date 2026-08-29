import { Awaitable, ISlashCommand, ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js"

const content: ISlashCommand = {
     execute(interaction: ChatInputCommandInteraction): Awaitable<void> {
        interaction.reply("test")
    },
    data: new SlashCommandBuilder().setName("test").setDescription("a test command")
}
const {data,execute} = content
export{ data,execute}
export default content