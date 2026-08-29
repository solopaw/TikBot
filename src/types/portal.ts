import { ITikopsBaseData, ITikOpsBase } from "./base";

interface IPortalData extends ITikopsBaseData {
  envelope_id: string;
  diamond_count: number;
  people_count: number;
}
interface IPortal extends ITikOpsBase {
  data: IPortalData;
}

export type { IPortal, IPortalData };