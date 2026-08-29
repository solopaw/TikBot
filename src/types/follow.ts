import { ITikopsBaseData, ITikOpsBase } from "./base";

interface IFollowData extends ITikopsBaseData {
    total_followers:number;
}
interface IFollow extends ITikOpsBase {
  data: IFollowData;
}

export type { IFollow, IFollowData };