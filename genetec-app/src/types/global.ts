export type EventRecord =
{
  id: string;
  title: string;
  date: Date;
  description: string;
};

export type ColumnKey = Exclude<keyof EventRecord, "id">;

export type Column = {
  accessor: ColumnKey;
  label: string;
  visible: boolean;
};

export type SortState = {
   accessor: ColumnKey;
   direction: "asc" | "desc";
} | null;

export type TimelineDay =
{
  key: string;
  date: Date;
  events: EventRecord[];
};

export const View =
{
  Timeline: "timeline",
  Grid: "grid",
} as const;

export type View = (typeof View)[keyof typeof View];