export default function ContactForm({locale}){
  const fa=locale==='fa';
  return <div className="contact-grid">
    <form className="contact-form" action="https://formsubmit.co/Reyhane.naderinejad@gmail.com" method="POST">
      <input type="hidden" name="_subject" value="New message from Codroom"/>
      <input type="hidden" name="_template" value="table"/>
      <input className="contact-honey" type="text" name="_honey" tabIndex="-1" autoComplete="off"/>
      <label>{fa?'نام':'Name'}<input name="name" required maxLength="100" autoComplete="name"/></label>
      <label>{fa?'ایمیل':'Email'}<input name="email" type="email" required maxLength="200" autoComplete="email"/></label>
      <label>{fa?'موضوع':'Subject'}<input name="subject" required maxLength="160"/></label>
      <label>{fa?'پیام':'Message'}<textarea name="message" required minLength="10" maxLength="5000" rows="7"/></label>
      <button className="btn primary" type="submit">{fa?'ارسال پیام':'Send message'} <span>↗</span></button>
      <small>{fa?'پیام با سرویس امن فرم برای ایمیل ریحانه ارسال می‌شود.':'The form service delivers your message to Reyhaneh by email.'}</small>
    </form>
    <aside className="contact-aside"><h2>{fa?'ارتباط مستقیم':'Direct contact'}</h2><p>{fa?'برای همکاری، پیشنهاد موضوع یا گزارش اشکال پیام بگذارید.':'Send a collaboration enquiry, topic suggestion or bug report.'}</p><a href="mailto:Reyhane.naderinejad@gmail.com">Reyhane.naderinejad@gmail.com</a></aside>
  </div>
}
