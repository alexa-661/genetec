
type EventGridProps =
{
   ref: (node: HTMLElement | null) => void;
   title: string;
   date: Date;
   details?: string;
   eventIndex: number;
   tabIndex: number;
   onKeyDownChange: (event: React.KeyboardEvent<HTMLElement>) => void;
   onFocusChange: (index: number) => void;
};

const Event = ({ ref, title, date, details, eventIndex, tabIndex, onKeyDownChange, onFocusChange }: EventGridProps) =>
{
   const hours = date.getHours();
   const minutes = date.getMinutes();
   const seconds = date.getSeconds();

   return (
      <div>
          <details>
            <summary
               ref={ref}
               tabIndex={tabIndex}
               onKeyDown={onKeyDownChange}
               onFocus={() => onFocusChange(eventIndex)}
            >
               <span>{hours}:{minutes}:{seconds} - </span>
               <span style={{ overflowWrap: "anywhere" }}>{title}</span>
            </summary>
            <p style={{ overflowWrap: "anywhere" }}>{details}</p>
          </details>
      </div>
   )
}

export default Event;
