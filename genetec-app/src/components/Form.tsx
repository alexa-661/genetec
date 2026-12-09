import { useEffect, useRef, useState } from "react";
import type { EventRecord } from "../types/global";
import { faker } from "@faker-js/faker";

type FormGridProps =
{
  onSave: (event: EventRecord) => boolean;
  onCancel: () => void;
  key: number;
};

const isValidDateTime = (dateTime: string) =>
{
   if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(dateTime))
   {
      return false;
   }

  const eventDate = new Date(dateTime);
  return dateTime !== "" && !isNaN(eventDate.getTime());
};

const Form = ({ onSave, onCancel } : FormGridProps) => {
   const titleRef = useRef<HTMLInputElement>(null);
   const dateTimeRef = useRef<HTMLInputElement>(null);
   const descriptionRef = useRef<HTMLTextAreaElement>(null);
   const closeButtonRef = useRef<HTMLButtonElement>(null);

   const [title, setTitle] = useState('');
   const [titleIsInvalid, setTitleIsInvalid] = useState(false);
   const [dateTime, setDateTime] = useState('');
   const [dateIsInvalid, setDateIsInvalid] = useState(false);
   const [description, setDescription] = useState('');
   const [descriptionIsInvalid, setDescriptionIsInvalid] = useState(false);
   const [warningMessage, setWarningMessage] = useState('');
   const [submissionSuccess, setSubmissionSuccess] = useState(false);
   const [successMessage, setSuccessMessage] = useState('');

   useEffect(() =>
   {
      if (submissionSuccess)
      {
         closeButtonRef.current?.focus();
      }
   }, [submissionSuccess]);

   const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) =>
   {
      setTitle(event.target.value);
      setTitleIsInvalid(false);
      setSubmissionSuccess(false);
      setSuccessMessage('');
   }

   const handleDateChange = (event: React.ChangeEvent<HTMLInputElement>) =>
   {
      setDateTime(event.target.value);
      setDateIsInvalid(false);
      setSubmissionSuccess(false);
      setSuccessMessage('');
   }  

   const handleDescriptionChange = (event: React.ChangeEvent<HTMLTextAreaElement>) =>
   {
      setDescription(event.target.value);
      setDescriptionIsInvalid(false);
      setSubmissionSuccess(false);
      setSuccessMessage('');
   }

   const onSubmitHandler = async (event: React.FormEvent<HTMLFormElement>) =>
   {
      event.preventDefault();

      const titleIsInvalid = !/^[a-zA-Z\s]+$/.test(title.trim());
      const dateIsInvalid = !isValidDateTime(dateTime);
      const descriptionIsInvalid = !/^[a-zA-Z0-9\s.,!?"'-]+$/.test(description.trim());

      setTitleIsInvalid(titleIsInvalid);
      setDateIsInvalid(dateIsInvalid);
      setDescriptionIsInvalid(descriptionIsInvalid);

      if (titleIsInvalid)
      {
         setWarningMessage(title.trim() ? 'The title can only contain letters and spaces.' : 'Please enter your title.');
         titleRef.current?.focus();
      }
      else if (dateIsInvalid)
      {
         setWarningMessage('Please enter a valid date and time.');
         dateTimeRef.current?.focus();
      }
      else if (descriptionIsInvalid)
      {
         setWarningMessage(description.trim() ? 'The description can only contain letters, numbers, spaces, and basic punctuation.' : 'Please enter a description.');
         descriptionRef.current?.focus();
      }
      else
      {

         setSuccessMessage('');
         const saved = onSave(
            {
               id: faker.string.uuid(),
               title: title.trim(),
               description: description.trim(),
               date: new Date(dateTime)
            }
         );

         if (!saved)
         {
            setSubmissionSuccess(false);
            setWarningMessage("An event with this title, date/time, and description already exists.");
         }
         else
         {
            setSubmissionSuccess(true);
            setWarningMessage('');
            setSuccessMessage('Your event has been accepted.');
            setTitle('');
            setDescription('');
            setDateTime('');
         }
      }
   };

   return (
      <div>
         <h2 id="new-event-dialog-title" style={{textAlign: 'left'}}>Submit a New Event</h2>
         <form
            noValidate
            onSubmit={onSubmitHandler}
            style={{
               display: 'grid',
               gridTemplateColumns: '7rem minmax(0, 1fr)',
               gap: '1rem',
               maxWidth: '40rem',
               textAlign: 'left',
               margin: '0 auto',
            }}
         >
            <label htmlFor="title" style={{marginRight: '1rem'}}>title:</label>
            <input
               ref={titleRef}
               type="text"
               id="title"
               title="title"
               required
               onChange={handleNameChange}
               value={title}
               aria-invalid={titleIsInvalid}
               aria-describedby={titleIsInvalid ? "form-warning" : undefined}
               style={
                  {
                     color: titleIsInvalid ? "red" : undefined,
                     borderColor: titleIsInvalid ? "red" : undefined
                  }
               }
            />
            <label htmlFor="date" style={{marginRight: '1rem'}}>date:</label>
            <input
               ref={dateTimeRef}
               type="datetime-local"
               id="date"
               value={dateTime}
               required
               onChange={handleDateChange}
               aria-invalid={dateIsInvalid}
               aria-describedby={dateIsInvalid ? "form-warning" : undefined}
               style={
                  {
                     color: dateIsInvalid ? "red" : undefined,
                     borderColor: dateIsInvalid ? "red" : undefined
                  }
               }
            />
            <label htmlFor="description" style={{marginRight: '1rem'}}>description:</label>
            <textarea
               ref={descriptionRef}
               id="description"
               title="description"
               required
               rows={6}
               onChange={handleDescriptionChange}
               value={description}
               aria-invalid={descriptionIsInvalid}
               aria-describedby={descriptionIsInvalid ? "form-warning" : undefined}
               style={
                  {
                     color: descriptionIsInvalid ? "red" : undefined,
                     borderColor: descriptionIsInvalid ? "red" : undefined
                  }
               }
            ></textarea>
            <div
               style={{ gridColumn: "2", display: "flex", justifyContent: "flex-end", gap: "0.75rem"}}
            >
               <button
                  ref={closeButtonRef}
                  aria-describedby={submissionSuccess ? "form-success" : undefined}
                  onClick={onCancel}
                  className={"outline-button"}
               >
                  { submissionSuccess? "Close" : "Cancel" }
               </button>
               <button type="submit">
                  Add
               </button>
            </div>
            <div
               id="form-warning"
               role="status"
               aria-live="polite"
               aria-atomic="true"
               style={{
                  gridColumn: '1 / -1',
                  color: 'red',
                  textAlign: 'right',
                  fontSize: '0.875rem',
               }}
            >
               {warningMessage}
            </div>
            <div
               id="form-success"
               style={{
                  gridColumn: '1 / -1',
                  color: 'green',
                  textAlign: 'right',
                  fontSize: '0.875rem',
               }}
            >
               {successMessage}
            </div>
         </form>
      </div>
   )
};

export default Form;