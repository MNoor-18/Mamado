import Image from 'next/image';

import { SocialMedia } from '@/components';
import { ContactData } from '@/constants';


const Contact = () => {

  return (
    <section className="page-bg padding-x padding-y">
          <h1 className="title-gradient text-center">{ContactData.title.en}</h1>
    
          <div className="min-h-120 flex flex-col lg:flex-row justify-between items-center">
            <div className="h-60 w-60 lg:h-144 lg:w-xl relative">
              <Image 
                src="/mail-sent.svg" 
                alt='Mail Sent' 
                fill  
                className="object-contain" 
              />
            </div>
    
            <div className="w-full sm:w-md lg:w-xl h-fit mt-5 overflow-hidden card-base flex flex-col items-center justify-center">
              <h4 className='text-center subtitle-gradient'>{ContactData.subtitle.en}</h4>
              <form className="w-full flex flex-col gap-4 p-6 *:p-2 *:border *:border-[#abf8f8] *:rounded-lg">
                <input type="text" placeholder={ContactData.form.nameP.en} />
                <input type="email" placeholder={ContactData.form.emailP.en} />
                <textarea placeholder={ContactData.form.messageP.en} rows={4} className="max-h-30 h-30 min-h-30"/>
                <button type="submit" className="btn-primary ">{ContactData.form.submitBtn.en}</button>
              </form>
              <div className='h-16 w-full'>
                <SocialMedia />
              </div>
            </div>
          </div>
        </section>
  )
}

export default Contact;