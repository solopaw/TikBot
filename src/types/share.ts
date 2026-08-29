import { ITikopsBaseData, ITikOpsBase } from "./base";

interface IShareData extends ITikopsBaseData {}
interface IShare extends ITikOpsBase {
  data: IShareData;
}

export type { IShare, IShareData };