
type EventGridProps = {
   title: string;
   date: Date;
   details?: string;
   tabIndex: number;
   onKeyDown: (event: React.KeyboardEvent<HTMLDetailsElement>) => void;
   onFocus: (event: React.FocusEvent<HTMLDetailsElement>) => void;
};

const Event = ({title, date, details, tabIndex, onKeyDown, onFocus}: EventGridProps) =>
{
   const hours = date.getHours();
   const minutes = date.getMinutes();
   const seconds = date.getSeconds();

   return (
      <div>
    
          <details className="event-details" tabIndex={tabIndex} onKeyDown={onKeyDown} onFocus={onFocus}>
            <summary>
               <span>{hours}:{minutes}:{seconds} - </span>
               <span>{title}</span>
            </summary>
            <p>{details}</p>
          </details>
      </div>
   )
}

export default Event;
