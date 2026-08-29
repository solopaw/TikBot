import { ITikopsBaseData, ITikOpsBase } from "./base";

interface IJoinData extends ITikopsBaseData {
  current_viewers: number;
}
interface IJoin extends ITikOpsBase {
  data: IJoinData;
}

export type { IJoin, IJoinData };