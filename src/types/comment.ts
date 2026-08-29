import { ITikOpsBase, ITikopsBaseData } from "./base";

interface IComment extends ITikOpsBase {
  data: ICommentData;
}
interface ICommentData extends ITikopsBaseData {
  comment: string;
  emotes: string;
}

export type { IComment, ICommentData };