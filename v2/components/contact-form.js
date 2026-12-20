'use client';
const rest='https://jhfxhsndourdzaianbtp.supabase.co/rest/v1/',apikey='sb_publishable_WdJBAabhS6tt95BOGGZR6Q_iGl5D5Sn';
export default function ContactForm({locale}){
  const fa=locale==='fa';
  return <div className="contact-grid">
    <form onSubmit={async e=>{
 e.preventDefault();
 const f=e.currentTarget,btn=f.querySelector('button'),data=new FormData(f);
 if(data.get('_honey')||btn.disabled)return;
 btn.disabled=true;
 // Retain the original email delivery path even if the inbox is unavailable.
 try{await fetch(rest+'cr_inbox',{method:'POST',headers:{apikey,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(Object.fromEntries(['name','subject','email','message'].map(k=>[k,data.get(k)]))),signal:AbortSignal.timeout(5000)})}catch{}
 btn.disabled=false;HTMLFormElement.prototype.submit.call(f);
 }} className="contact-form"  action="https://formsubmit.co/Reyhane.naderinejad@gmail.com" method="POST">
      <input type="hidden" name="_subject" value="New message from Codroom"/>
      <input type="hidden" name="_template" value="table"/>
      <input className="contact-honey" type="text" name="_honey" tabIndex="-1" autoComplete="off"/>
      <label>{fa?'نام':'Name'}<input name="name" required maxLength="100" autoComplete="name"/></label>
      <label>{fa?'ایمیل':'Email'}<input name="email" type="email" required maxLength="200" autoComplete="email"/></label>
      <label>{fa?'موضوع':'Subject'}<input name="subject" required maxLength="160"/></label>
      <label>{fa?'پیام':'Message'}<textarea name="message" required minLength="10" maxLength="5000" rows="7"/></label>
      <button className="btn primary" type="submit">{fa?'ارسال پیام':'Send message'} <span>↗</span></button>
      <small>{fa?'پیام در صندوق کدروم ثبت و از طریق FormSubmit به ایمیل ریحانه ارسال می‌شود.':'Messages are stored in Codroom and forwarded via FormSubmit to Reyhaneh.'}</small>
    </form>
    <aside className="contact-aside"><h2>{fa?'ارتباط مستقیم':'Direct contact'}</h2><p>{fa?'برای همکاری، پیشنهاد موضوع یا گزارش اشکال پیام بگذارید.':'Send a collaboration enquiry, topic suggestion or bug report.'}</p><a href="mailto:Reyhane.naderinejad@gmail.com">Reyhane.naderinejad@gmail.com</a></aside>
  </div>
}
