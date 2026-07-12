import Button from '../button/button';
import styles from './ContactForm.module.css';
import {MdMessage} from "react-icons/md";
import { IoCallSharp } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { BsDisplay } from 'react-icons/bs';
import { useState } from 'react';
const ContactForm = () => {

  const [name,setName]=useState('Name');
  const [email,setEmail]=useState('emailname@gmail.com');
  const [text,setText]=useState('Any text you want to write');

   const onSubmit= (event) =>
   {
    event.preventDefault();


      setName(event.target[0].value);
       setEmail(event.target[1].value);
       setText (event.target[2].value);
   }



  return (
    <div className={`${styles.container} container`}>

      <div className={styles.formsection}>

        <div className={styles.top_btn}>
       <Button text="VIA SUPPORT CHAT" icon={<MdMessage/>}/>
       <Button text="VIA CALL " icon={<IoCallSharp />}/>
      </div>

      <Button 
      isOutline={true}
      text="VIA EMAIL FORM " icon={<MdEmail />}/>
      
      <form onSubmit={onSubmit}>
         <div className={styles.mainform}>
          <label htmlFor='name'>Name</label>
          <input type='text' name='name'></input>
         </div>

         <div className={styles.mainform}>
          <label htmlFor='email'>E-mail</label>
          <input type='email' name='email'></input>
         </div>

         <div className={styles.mainform}>
          <label htmlFor='text'>Text</label>
          <textarea  name='text' rows='6'></textarea>
         </div>

           <div 
      style={{
        display:'flex',
        justifyContent:'end',
        padding : '0 3px',
      }}>
         <Button
         text="Submit" />
      </div>

<div>{name + "   " + email + "     " + text}</div>

      </form>

      </div>

      <div className={styles.images}>
        <img src='images\Service 24_7-pana 1.svg' width={355} height={300}></img>
      </div>

    </div>
  )
}

export default ContactForm