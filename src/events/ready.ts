import { Client } from "discord.js";
import { TikOpsKit } from "../structures/TikOpsKit";
import {
  onComment,
  onClose,
  onGift,
  onOpen,
  onFollow,
  onLike,
  onJoin,
  onChest,
  onPortal,
  onShare,
  onSuperFan,
} from "./tikops";
import { setupInteractions } from "../handlers";

function callReady(client: Client<true>) {
  const tikops = new TikOpsKit(client);

  tikops.on("comment", (c, o) => onComment(c, o));
  tikops.on("gift", (c, o) => onGift(c, o));
  tikops.on("like", (c, o) => onLike(c, o));
  tikops.on("follow", (c, o) => onFollow(c, o));
  tikops.on("share", (c, o) => onShare(c, o));
  tikops.on("join", (c, o) => onJoin(c, o));
  tikops.on("superFan", (c, o) => onSuperFan(c, o));
  tikops.on("treasure_chest", (c, o) => onChest(c, o));
  tikops.on("portal", (c, o) => onPortal(c, o));
  tikops.on("open", (c) => onOpen(c));
  tikops.on("close", (c) => onClose(c));

  

  setupInteractions(client)
  client.tikops = tikops;
  console.log("logged into bot " + client.user.username);
}

export default callReady;


