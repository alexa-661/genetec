
type EventGridProps = {
  title: string;
  date: Date;
  details?: string;
};

const Event = ({title, date, details}: EventGridProps) =>
{
   const hours = date.getHours();
   const minutes = date.getMinutes();
   const seconds = date.getSeconds();

   return (
      <div>
    
          <details className="event-details">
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
