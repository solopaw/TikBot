import { APIEmbedField, EmbedBuilder, RestOrArray } from "discord.js";
import { IChest, IGift, IJoin } from "./types";
import path from "path";
import fs from "fs";

function createUserJoinEmbed(join: IJoin) {
  const embed = new EmbedBuilder();
  embed.setTitle("User Joined");
  embed.setDescription("A user has joined the tiktok live");
  let fields: RestOrArray<APIEmbedField> = [
    {
      name: "Username",
      value: join.data.viewer_username,
    },
    {
      name:"Display Name",
      value:join.data.display_name
    }
  ];

  embed.setColor("Blue")
  embed.setFields(fields);
  return embed;
}
function createGiftEmbed(join: IGift) {
  const embed = new EmbedBuilder();
  embed.setTitle("User Gifted");
  embed.setDescription("Someone has sent a gift");
  let fields: RestOrArray<APIEmbedField> = [
    {
      name: "Username",
      value: join.data.viewer_username,
    },
    {
      name:"Display Name",
      value:join.data.display_name
    },
    {
      name: "Gift Name",
      value: join.data.gift_name,
    },
    {
      name: "Gift Amount",
      value: join.data.gift_count.toString(),
    },
    {
      name: "Gift Value",
      value: join.data.gift_value.toString(),
    },
  ];
  embed.setFields(fields);
  embed.setColor("Green")
  embed.setAuthor({name:join.data.viewer_username,iconURL:join.data.gift_image_url});
  return embed;
}
function getBasePath(p: string) {
  return path.join(__dirname, p);
}
function getSelectMenuPath(p: string) {
  return path.join(__dirname, "menus", p);
}
function getCommandsPath(p: string) {
  return path.join(__dirname, "commands", p);
}
function createFolderIfNotExist(foldersPath: fs.PathLike) {
  if (!fs.existsSync(foldersPath)) {
    fs.mkdir(foldersPath, (e) => {
      if (e) {
        console.error(e);
      } else {
      }
    });
  }
}
function createChestEmbed(join: IChest) {
  const embed = new EmbedBuilder();
  embed.setTitle("User Gifted");
  embed.setDescription("Someone has sent a Treasure box");
  let fields: RestOrArray<APIEmbedField> = [
    {
      name: "Username",
      value: join.data.viewer_username,
    },
    {
      name:"Display Name",
      value:join.data.display_name
    },
    
    {
      name: "Coin Amount",
      value: join.data.diamond_count.toString(),
    },
    {
      name: "People Count",
      value: join.data.people_count.toString(),
    },
  ];
  embed.setFields(fields);
  embed.setColor("Red")
  // embed.setAuthor({name:join.data.viewer_username,iconURL:join.data.gift_image_url});
  return embed;
}
export {
  createUserJoinEmbed,
  createGiftEmbed,
  getBasePath,
  getSelectMenuPath,
  getCommandsPath,
  createFolderIfNotExist,
  createChestEmbed
};
