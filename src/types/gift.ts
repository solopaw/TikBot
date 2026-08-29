import { ITikopsBaseData, ITikOpsBase } from "./base";

interface IGiftData extends ITikopsBaseData {
  gift_id: number;
  gift_name: string;
  gift_count: number;
  gift_value: number;
  gift_image_url: string;
  gift_image_hash: string;
}
interface IGift extends ITikOpsBase {
  data: IGiftData;
}

export type { IGift, IGiftData };