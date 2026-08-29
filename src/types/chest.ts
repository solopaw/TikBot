import { ITikopsBaseData, ITikOpsBase } from "./base";

interface IChestData extends ITikopsBaseData {
      envelope_id: string;

  diamond_count: number;

  people_count: number;
}
interface IChest extends ITikOpsBase {
  data: IChestData;
}

export type { IChest, IChestData };