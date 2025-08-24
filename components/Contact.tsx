"use client";
import { Title } from '@/components';
import { IContact } from '@/types';

const Contact = ({contactData}: {contactData: IContact}) => {

  return (
    <div id="contact" className="flex flex-col items-center page-bg padding-x padding-y">
      <Title theTitle={contactData.title}/>
      <div className="flex items-center justify-center min-h-120 ">
        <div className='w-full md:w-lg'>
          <h4 className="text-center subtitle-gradient">{contactData.subtitle}</h4>
          <form dir='rtl' className="w-full flex flex-col gap-4 p-6 *:p-2 *:border-b *:border-amber-800 ">
            <input type="text" placeholder={contactData.form.nameP} />
            <input type="email" placeholder={contactData.form.emailP} />
            <textarea placeholder={contactData.form.messageP} rows={4} className="max-h-30 h-30 min-h-30"/>
            <button type="submit" className="p-1 btn-primary">{contactData.form.submitBtn}</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact;