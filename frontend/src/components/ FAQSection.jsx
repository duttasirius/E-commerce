import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept major payment methods including credit cards, debit cards, UPI, net banking, and other secure online payment options available at checkout.",
  },
  {
    question: "How long will it take for my order to arrive?",
    answer:
      "Most orders are delivered within 3–7 business days. Delivery times may vary depending on your location and the availability of the product.",
  },
  {
    question: "Can I track my order after it has been shipped?",
    answer:
      "Yes. Once your order has been shipped, you will receive tracking information that allows you to monitor your delivery status.",
  },
  {
    question: "Can I return or exchange a product?",
    answer:
      "Yes, eligible products can be returned or exchanged according to our return policy. Make sure the product is unused and in its original condition.",
  },
  {
    question: "How do I know which size is right for me?",
    answer:
      "You can check the size guide available on the product page before placing your order. If you are still unsure, our support team can help you choose the right size.",
  },
  {
    question: "Can I cancel or modify my order after placing it?",
    answer:
      "Orders can be cancelled or modified if they have not yet been processed or shipped. Please contact our support team as soon as possible.",
  },
  {
    question: "Are all products available on the website in stock?",
    answer:
      "We try to keep our inventory updated in real time. However, some products or sizes may occasionally become unavailable due to high demand.",
  },
  {
    question: "Do you offer Cash on Delivery?",
    answer:
      "Cash on Delivery may be available for selected locations and products. You will see the available payment options during checkout.",
  },
  {
    question: "What should I do if I receive a damaged or incorrect product?",
    answer:
      "Please contact our customer support team as soon as possible with your order details and photos of the product. We will help resolve the issue quickly.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "You can contact our customer support team through the contact details provided on our website. We are always happy to help with your orders and questions.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#f8faf9] to-white py-24 sm:py-28 lg:py-32">
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10%] top-[10%] h-[350px] w-[350px] rounded-full bg-emerald-100/30 blur-3xl" />

        <div className="absolute bottom-[-10%] right-[-5%] h-[400px] w-[400px] rounded-full bg-emerald-50/50 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-12 text-center">
          <span className="mb-4 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-emerald-600">
            FAQ
          </span>

          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Frequently asked questions
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Everything you need to know about shopping, payments, delivery,
            returns, and your orders.
          </p>
        </div>

        {/* FAQ List */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white/80 shadow-sm backdrop-blur-sm">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.04,
                }}
                className={`border-b border-slate-200 last:border-b-0 ${
                  isOpen ? "bg-slate-50/70" : "bg-white/80"
                }`}
              >
                {/* Question */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left transition-colors duration-300 hover:bg-slate-50 sm:px-8"
                >
                  <span className="text-sm font-medium text-slate-800 sm:text-base">
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 border-emerald-200 bg-emerald-50 text-emerald-600"
                        : ""
                    }`}
                  >
                    <ChevronDown size={18} strokeWidth={1.7} />
                  </span>
                </button>

                {/* Answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.3,
                        ease: "easeInOut",
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pr-16 sm:px-8 sm:pb-7 sm:pr-20">
                        <p className="text-sm leading-7 text-slate-500 sm:text-base">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
