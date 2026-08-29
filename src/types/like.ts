import { ITikopsBaseData, ITikOpsBase } from "./base";

interface ILikeData extends ITikopsBaseData {
  like_count: number;
  total_likes: number;
}
interface ILike extends ITikOpsBase {
  data: ILikeData;
}

export type { ILike, ILikeData };