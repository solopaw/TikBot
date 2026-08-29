
interface ITikOpsBase{
   v: number;
  id: string;
  correlation_id: string;
  user_id: string;
  session_id: string;
  type: string;
  room_id: string;
  received_at: string;
  normalized_at: string;
}
interface ITikopsBaseData{
  username: string;
    viewer_id: string;
    viewer_username: string;
    display_name: string;
    profile_picture: string;
    is_follower: boolean;
    is_subscriber: boolean;
    is_moderator: boolean;
}

export type {
    ITikOpsBase,
    ITikopsBaseData
}