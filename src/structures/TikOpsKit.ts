import { Client } from "discord.js";
import EventEmitter from "events";
import {
  IGift,
  IComment,
  IJoin,
  IShare,
  ILike,
  IFollow,
  IPortal,
  IChest,
  ISuperFan,
} from "../types";
import WebSocket from "ws";
import { API_KEY, WS_URL } from "../tikops";

interface TikOpsEvents {
  comment: [client: Client<true>, comment: IComment];
  gift: [client: Client<true>, gift: IGift];
  like: [client: Client<true>, like: ILike];
  follow: [client: Client<true>, follow: IFollow];
  share: [client: Client<true>, share: IShare];
  join: [client: Client<true>, join: IJoin];
  superFan: [client: Client<true>, superfan: ISuperFan];
  treasure_chest: [client: Client<true>, gift: IChest];
  portal: [client: Client<true>, portal: IPortal];
  open: [client: Client<true>];
  close: [client: Client<true>];
}
interface TikOpsKitOpts {
  apiKey: string;
}
class TikOpsKit extends EventEmitter<TikOpsEvents> {
  private ws: WebSocket;
  client: Client<true>;
  constructor(
    client: Client<true>,
    opts: TikOpsKitOpts = { apiKey: API_KEY! },
  ) {
    super();
    this.client = client;

    this.ws = new WebSocket(WS_URL, {
      headers: { Authorization: `Bearer ${opts.apiKey}` },
    });
    this.setupEvents();
  }
  setupEvents() {
    this.ws.on("open", () => {
      // Optional: filter events (all types are subscribed by default on connect)
      this.ws.send(
        JSON.stringify({
          type: "subscribe",
          events: [
            "comment",
            "gift",
            "like",
            "follow",
            "share",
            "join",
            "superfan",
            "treasure_chest",
            "portal",
          ],
        }),
      );
      this.emit("open",this.client);
    });

    this.ws.on("message", (raw) => {
      const envelope = JSON.parse(raw.toString());

      if (envelope.type === "subscribed" || envelope.type === "error") {
        console.log("Control:", envelope);
        return;
      }

      switch (envelope.type) {
        case "comment":
          const commentData: IComment = envelope;
          this.emit("comment", this.client, commentData);
          // console.log(envelope)
          break;
        case "gift":
          const giftData: IGift = envelope;
          this.emit("gift", this.client, giftData);
          break;
        case "join":
          const joinData: IJoin = envelope;
          this.emit("join", this.client, joinData);
          break;

        case "like":
          const likeData: ILike = envelope;
          this.emit("like", this.client, likeData);
          break;
        case "follow":
          const followData: IFollow = envelope;
          this.emit("follow", this.client, followData);
          break;
        case "share":
          const shareData: IShare = envelope;
          this.emit("share", this.client, shareData);
          break;

        case "superFan":
          const superFanData: ISuperFan = envelope;
          this.emit("superFan", this.client, superFanData);
          break;
        case "treasure_chest":
          const chestData: IChest = envelope;
          this.emit("treasure_chest", this.client, chestData);
          break;
        case "portal":
          const portalData: IPortal = envelope;
          this.emit("portal", this.client, portalData);
          break;

        default:
          console.log(envelope.type, envelope.data);
      }
    });

    this.ws.on("close", () => this.emit("close",this.client));
    this.ws.on("error", (err) =>
      console.error("WebSocket error:", err.message),
    );
  }
  on<E extends string | symbol>(
    eventName:
      | "comment"
      | "gift"
      | "like"
      | "follow"
      | "share"
      | "join"
      | "superFan"
      | "treasure_chest"
      | "portal"
      | "open"
      | "close"
      | E,
    listener: (
      ...args: E extends keyof TikOpsEvents
        ? TikOpsEvents[E]
        : E extends keyof EventEmitter.EventEmitterEventMap
          ? EventEmitter.EventEmitterEventMap[E]
          : any[]
    ) => void,
  ): this {
    return super.on(eventName, listener);
  }
}
export { TikOpsKit };
