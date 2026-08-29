import { ITikopsBaseData, ITikOpsBase } from "./base";

interface ISuperFanData extends ITikopsBaseData {}
interface ISuperFan extends ITikOpsBase {
  data: ISuperFanData;
}

export type { ISuperFan, ISuperFanData };