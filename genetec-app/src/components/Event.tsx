
type EventGridProps = {
   ref: (node: HTMLElement | null) => void;
   title: string;
   date: Date;
   details?: string;
   eventIndex: number;
   tabIndex: number;
   onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => void;
   onFocus: (index: number) => void;
};

const Event = ({ ref, title, date, details, eventIndex, tabIndex, onKeyDown, onFocus }: EventGridProps) =>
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
               onKeyDown={onKeyDown}
               onFocus={() => onFocus(eventIndex)}
            >
               <span>{hours}:{minutes}:{seconds} - </span>
               <span>{title}</span>
            </summary>
            <p>{details}</p>
          </details>
      </div>
   )
}

export default Event;
