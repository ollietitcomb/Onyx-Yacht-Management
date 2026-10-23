'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Look',
    description:
      'We go over the vessel, how you use it, the paperwork, and anything that needs attention now.',
  },
  {
    number: '02',
    title: 'Sort',
    description:
      'Safety, compliance and maintenance gaps first. Scope and cost agreed before work starts.',
  },
  {
    number: '03',
    title: 'Plan',
    description:
      'A maintenance plan that avoids wasted spend, timed around how you actually use the boat.',
  },
  {
    number: '04',
    title: 'Look after',
    description:
      'Ongoing care, regular updates, and one contact to call. The vessel stays ready to use.',
  },
];

export function Process() {
  return (
    <section className="section-padding bg-fog">
      <div className="container-custom">
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
            Our approach
          </p>
          <h2 className="mt-3 font-sans text-[38px] font-light tracking-[-0.02em] text-ink sm:text-5xl">
            Simple to start, easy to live with
          </h2>
          <p className="mt-4 text-lg font-light text-slate">
            Clear from the first conversation.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-8 hidden h-px w-full bg-neutral-200 lg:block"></div>
              )}

              <div className="relative flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center bg-white">
                  <span className="font-sans text-3xl font-light text-neutral-300">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-6 font-sans text-[17px] font-medium text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm text-slate">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
