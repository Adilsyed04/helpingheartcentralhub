export type ReportStatus =
  | "Draft"
  | "Submitted"
  | "Reviewed";

export interface Report {
  id: string;
  month: string;
  status: ReportStatus;
  updatedAt: string;
}