'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Code, Sparkles, Database, Cloud, GraduationCap, Phone, MessageCircle, Mail } from 'lucide-react'

const skills = [
  { name: 'JavaScript', icon: Code, level: 95 },
  { name: 'React & Node.js', icon: Sparkles, level: 90 },
  { name: 'MongoDB', icon: Database, level: 85 },
  { name: 'Cloud Computing', icon: Cloud, level: 88 },
]

const experiences = [
  {
    year: 'حال حاضر',
    title: 'دانشجوی کارشناسی ارشد نرم‌افزار',
    description: 'دانشگاه دولتی الزهرا - ادامه تحصیل و یادگیری تکنولوژی‌های مدرن',
  },
  {
    year: 'چهار سال',
    title: 'کارشناس فنی و رابط واحد فروش',
    description: 'شرکت پارسه پلاس تهران - کار با سیستم‌های تلفنی پیشرفته ۳CX آلمان و تجهیزات مخابراتی',
  },
  {
    year: 'پیش از آن',
    title: 'مهندسی فناوری اطلاعات',
    description: 'شروع مسیر با درس برنامه‌نویسی ++C که علاقه به کدنویسی را آشکار کرد',
  },
]

export default function AboutPage() {
  return (
    <div className="pt-20 min-h-screen bg-dark-bg">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-dark-bg via-dark-surface to-dark-bg text-dark-text py-20 border-b border-primary-500/20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl border border-primary-500/30">
                <Image
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80"
                  alt="زینب نادرینژاد"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent"></div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary-500 to-primary-300 bg-clip-text text-transparent">
                زینب نادرینژاد
              </h1>
              <h2 className="text-2xl mb-4 text-dark-text/80">توسعه‌دهنده نرم‌افزار و دانشجوی کارشناسی ارشد</h2>
              <p className="text-lg mb-6 leading-relaxed text-dark-text/70">
                متولد شهریور ۱۳۶۵، دزفول. مسیرم با چالش‌های اقتصادی آغاز شد اما با پشتکار و علاقه به برنامه‌نویسی ادامه یافت.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="tel:+989123456789" className="flex items-center space-x-2 space-x-reverse bg-dark-surface border border-primary-500/30 text-primary-500 px-4 py-2 rounded-lg hover:bg-primary-500/10 hover:border-primary-500 transition-all duration-300">
                  <Phone size={18} />
                  <span>+98 912 345 6789</span>
                </a>
                <a href="#" className="flex items-center space-x-2 space-x-reverse bg-dark-surface border border-primary-500/30 text-primary-500 px-4 py-2 rounded-lg hover:bg-primary-500/10 hover:border-primary-500 transition-all duration-300">
                  <MessageCircle size={18} />
                  <span>@zeynab_naderi</span>
                </a>
                <a href="mailto:info@zeynabnaderi.com" className="flex items-center space-x-2 space-x-reverse bg-dark-surface border border-primary-500/30 text-primary-500 px-4 py-2 rounded-lg hover:bg-primary-500/10 hover:border-primary-500 transition-all duration-300">
                  <Mail size={18} />
                  <span>ایمیل</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-dark-bg">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-6 text-primary-500">درباره من</h2>
            <div className="prose prose-lg max-w-none text-dark-text/80 leading-relaxed space-y-6 text-lg">
              <p>
                من زینب نادرینژاد، زاده‌ی شهر دزفول و متولد شهریور ۱۳۶۵ هستم. مسیر تحصیلی‌ام با چالش‌های اقتصادی و وقفه‌ای پس از دبیرستان آغاز شد، اما در نهایت توانستم رشته‌ی مهندسی فناوری اطلاعات را ادامه دهم. یکی از نقاط عطف دوران دانشگاه، گذراندن درس برنامه‌نویسی ++C بود که علاقه‌ی عمیق من به کدنویسی را آشکار کرد.
              </p>
              <p>
                پس از ۹ سال فاصله، با تلاش و پشتکار وارد رشته‌ی نرم‌افزار در دانشگاه دولتی الزهرا شدم و اکنون دانشجوی کارشناسی ارشد نرم‌افزار هستم.
              </p>
              <p>
                در طول بیش از ده سال فعالیت حرفه‌ای، در حوزه‌های مختلف شغلی تجربه کسب کرده‌ام؛ از جمله چهار سال به‌عنوان کارشناس فنی و رابط واحد فروش تجهیزات مخابراتی و شبکه‌های کامپیوتری در شرکت پارسه پلاس تهران، جایی که با سیستم‌های تلفنی پیشرفته مانند ۳CX آلمان کار کردم. حضور در نمایشگاه الکامپ و تشویق همکارانم، انگیزه‌ی بیشتری برای ورود جدی‌تر به دنیای نرم‌افزار و نوآوری در من ایجاد کرد.
              </p>
              <p>
                این مسیر باعث شد با جدیت به یادگیری زبان‌ها و ابزارهای مدرن برنامه‌نویسی روی بیاورم؛ از جمله JavaScript، React، Node.js، Express، Tailwind، Bootstrap، سیستم‌های مانیتورینگ مانند Zabbix، پایگاه‌داده‌هایی چون MongoDB و همچنین تقویت زبان انگلیسی برای پیشرفت بیشتر.
              </p>
              <p>
                امروز همچنان در حال تکمیل این مسیر هستم و با علاقه‌ای عمیق به خلق و تولید خلاقانه در زمینه‌ی توسعه نرم‌افزار، برنامه‌نویسی ابری (Cloud) و اینترنت اشیا (IoT)، امیدوارم بتوانم در این راه پیشرفت کنم و تا پایان عمر فردی مفید و اثرگذار باشم.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-dark-surface">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-primary-500">مهارت‌ها</h2>
            <p className="text-dark-text/60">تخصص‌ها و مهارت‌های من در زمینه فناوری</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {skills.map((skill, index) => {
              const Icon = skill.icon
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-dark-bg rounded-xl p-6 border border-primary-500/20"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <Icon className="text-primary-500 text-2xl" />
                      <h3 className="text-xl font-bold text-dark-text">{skill.name}</h3>
                    </div>
                    <span className="text-primary-500 font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-dark-surface rounded-full h-3">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                      className="bg-gradient-to-r from-primary-500 to-primary-300 h-3 rounded-full"
                    />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 bg-dark-bg">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-primary-500">تجربیات</h2>
            <p className="text-dark-text/60">سوابق کاری و حرفه‌ای من</p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-dark-surface rounded-xl p-6 border border-primary-500/20"
              >
                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="bg-primary-500/20 p-3 rounded-lg border border-primary-500/30">
                    <GraduationCap className="text-primary-500 text-2xl" />
                  </div>
                  <div className="flex-1">
                    <div className="text-primary-500 font-semibold mb-2">{exp.year}</div>
                    <h3 className="text-xl font-bold mb-2 text-dark-text">{exp.title}</h3>
                    <p className="text-dark-text/70">{exp.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
