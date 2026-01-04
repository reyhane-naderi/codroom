'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, FileText, Percent, Shield, AlertCircle } from 'lucide-react'

export default function DomainRulesPage() {
  return (
    <div className="pt-20 min-h-screen bg-dark-bg text-dark-text">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Link
            href="/domains"
            className="inline-flex items-center space-x-2 space-x-reverse text-primary-400 hover:text-primary-300 mb-4"
          >
            <ArrowLeft size={20} />
            <span>بازگشت به بازار دامنه</span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
            قوانین و کارمزد
          </h1>
          <p className="text-dark-text/70 text-lg">
            قوانین خرید و فروش دامنه و کارمزد Coderoom
          </p>
        </motion.div>

        {/* Commission Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-dark-surface rounded-xl p-8 mb-8 border border-primary-500/30"
        >
          <div className="flex items-center space-x-3 space-x-reverse mb-6">
            <Percent className="text-primary-500" size={32} />
            <h2 className="text-2xl font-bold text-primary-500">کارمزد Coderoom</h2>
          </div>
          
          <div className="space-y-6">
            <div className="bg-dark-bg rounded-lg p-6 border border-primary-500/20">
              <h3 className="text-xl font-bold mb-3 text-dark-text">فروش دامنه</h3>
              <p className="text-dark-text/80 mb-2">
                کارمزد ثابت <span className="text-primary-400 font-bold">10%</span> از مبلغ فروش
              </p>
              <p className="text-dark-text/70 text-sm">
                کارمزد پس از تکمیل انتقال مالکیت و تایید خریدار از حساب فروشنده کسر می‌شود.
              </p>
            </div>
            
            <div className="bg-dark-bg rounded-lg p-6 border border-primary-500/20">
              <h3 className="text-xl font-bold mb-3 text-dark-text">فروش محصول/قالب</h3>
              <p className="text-dark-text/80 mb-2">
                کارمزد ثابت <span className="text-primary-400 font-bold">10%</span> از هر تراکنش
              </p>
              <p className="text-dark-text/70 text-sm">
                تسویه حساب به صورت دوره‌ای (هفتگی یا ماهانه) انجام می‌شود.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Rules Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-dark-surface rounded-xl p-8 mb-8 border border-primary-500/30"
        >
          <div className="flex items-center space-x-3 space-x-reverse mb-6">
            <FileText className="text-primary-500" size={32} />
            <h2 className="text-2xl font-bold text-primary-500">قوانین و مقررات</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-3 text-dark-text">مسئولیت‌ها</h3>
              <ul className="space-y-2 text-dark-text/80">
                <li className="flex items-start space-x-2 space-x-reverse">
                  <span className="text-primary-400 mt-1">•</span>
                  <span>مسئولیت اصالت دامنه و محصولات با فروشنده است</span>
                </li>
                <li className="flex items-start space-x-2 space-x-reverse">
                  <span className="text-primary-400 mt-1">•</span>
                  <span>Coderoom به عنوان واسط و پلتفرم عمل می‌کند</span>
                </li>
                <li className="flex items-start space-x-2 space-x-reverse">
                  <span className="text-primary-400 mt-1">•</span>
                  <span>فروشنده باید مدارک مالکیت دامنه را ارائه دهد</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-3 text-dark-text">انتقال‌ها و گارانتی</h3>
              <ul className="space-y-2 text-dark-text/80">
                <li className="flex items-start space-x-2 space-x-reverse">
                  <span className="text-primary-400 mt-1">•</span>
                  <span>انتقال دامنه باید حداکثر 7 روز کاری پس از پرداخت انجام شود</span>
                </li>
                <li className="flex items-start space-x-2 space-x-reverse">
                  <span className="text-primary-400 mt-1">•</span>
                  <span>در صورت عدم انتقال، مبلغ به خریدار بازگردانده می‌شود</span>
                </li>
                <li className="flex items-start space-x-2 space-x-reverse">
                  <span className="text-primary-400 mt-1">•</span>
                  <span>مسئولیت مشکلات فنی پس از انتقال با خریدار است</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-3 text-dark-text">بازپرداخت</h3>
              <ul className="space-y-2 text-dark-text/80">
                <li className="flex items-start space-x-2 space-x-reverse">
                  <span className="text-primary-400 mt-1">•</span>
                  <span>قالب‌ها: بازگشت پول تا 7 روز در صورت مشکل فنی تایید شده</span>
                </li>
                <li className="flex items-start space-x-2 space-x-reverse">
                  <span className="text-primary-400 mt-1">•</span>
                  <span>دامنه‌ها: بازگشت پول فقط در صورت عدم انتقال توسط فروشنده</span>
                </li>
                <li className="flex items-start space-x-2 space-x-reverse">
                  <span className="text-primary-400 mt-1">•</span>
                  <span>محصولات دانلودی: بازگشت پول تا 24 ساعت پس از خرید</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Warning Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-6"
        >
          <div className="flex items-start space-x-3 space-x-reverse">
            <AlertCircle className="text-yellow-500 flex-shrink-0 mt-1" size={24} />
            <div>
              <h3 className="text-lg font-bold text-yellow-500 mb-2">توجه مهم</h3>
              <p className="text-dark-text/80 text-sm">
                قبل از خرید یا فروش دامنه، حتماً قوانین و مقررات را مطالعه کنید. 
                در صورت هرگونه سوال، با تیم پشتیبانی Coderoom تماس بگیرید.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

