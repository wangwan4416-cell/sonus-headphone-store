import { useState } from 'react'
import { motion } from 'framer-motion'
import { faqs } from '../data/faq'
import { placeholderImages } from '../data/images'
import { IoAdd, IoRemove } from 'react-icons/io5'

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-dark-border">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left"
      >
        <span className="text-white font-medium pr-4">{question}</span>
        {open ? <IoRemove className="text-gold flex-shrink-0" /> : <IoAdd className="text-gold flex-shrink-0" />}
      </button>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="pb-5"
        >
          <p className="text-dark-muted text-sm leading-relaxed">{answer}</p>
        </motion.div>
      )}
    </div>
  )
}

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-24"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">About</p>
          <h1 className="text-3xl md:text-5xl font-light mb-4">关于 SONUS</h1>
          <p className="text-dark-muted max-w-2xl text-lg">我们相信，伟大的声音值得被完美呈现。</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-24 items-center">
          <div>
            <h2 className="text-2xl font-light mb-6">我们的故事</h2>
            <p className="text-dark-muted leading-relaxed mb-4">
              SONUS 由一群声学工程师和音乐爱好者于 2018 年创立。我们的使命很简单：打造能忠实还原音乐的耳机，让每一位听众都能感受到艺术家在录音室中想要表达的情感。
            </p>
            <p className="text-dark-muted leading-relaxed mb-4">
              经过 3 年的研发，我们于 2021 年发布了第一款产品——Aurum X1 平板磁性耳机。它获得了专业音频社区的一致好评，也坚定了我们继续在声学领域探索的决心。
            </p>
            <p className="text-dark-muted leading-relaxed">
              如今，SONUS 的产品线涵盖从专业录音室监听、高端无线降噪到运动耳机的完整音频生态。但我们始终保持着创业之初的信念：对声音不妥协。
            </p>
          </div>
          <img src={placeholderImages.about} alt="SONUS 团队" className="w-full grayscale" />
        </div>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <h2 className="text-2xl font-light mb-8">常见问题</h2>
          <div className="max-w-3xl">
            {faqs.map(faq => (
              <FAQItem key={faq.question} {...faq} />
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          id="contact"
          className="bg-dark-card border border-dark-border p-8 md:p-12"
        >
          <h2 className="text-2xl font-light mb-8">联系我们</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-gold text-sm uppercase tracking-wide mb-2">客服邮箱</h4>
              <p className="text-dark-muted">support@sonus-audio.com</p>
            </div>
            <div>
              <h4 className="text-gold text-sm uppercase tracking-wide mb-2">商务合作</h4>
              <p className="text-dark-muted">business@sonus-audio.com</p>
            </div>
            <div>
              <h4 className="text-gold text-sm uppercase tracking-wide mb-2">体验中心</h4>
              <p className="text-dark-muted text-sm">北京 · 上海 · 深圳 · 成都<br />预约制，请致电 400-888-SONUS</p>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  )
}
