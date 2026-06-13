export type ViewState = "splash" | "home" | "waste" | "energy" | "traffic" | "portal" | "login" | "account";

export interface Message {
  role: "user" | "model";
  text: string;
  image?: string;
  timestamp: string;
}

export interface IssueReport {
  category: string;
  description: string;
  image?: string;
  timestamp: string;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  score: number;
  isCurrentUser: boolean;
  avatarColor: string;
}
