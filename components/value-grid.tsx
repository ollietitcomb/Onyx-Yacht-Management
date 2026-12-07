'use client';

import { motion } from 'framer-motion';
import {
  Phone,
  Receipt,
  MessageSquare,
  Handshake,
  CalendarDays,
  Anchor,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const values = [
  {
    icon: Phone,
    title: 'One contact',
    description: 'One person throughout, who knows you, the vessel, and the plan.',
  },
  {
    icon: Receipt,
    title: 'No surprises',
    description: 'Clear scope and cost before work starts. Fixed retainers, no hidden fees.',
  },
  {
    icon: MessageSquare,
    title: 'Honest advice',
    description: 'We tell you what we genuinely think, even when that means doing less.',
  },
  {
    icon: Handshake,
    title: 'People we trust',
    description: 'Yards and specialists we know first-hand, across the Solent and South Coast.',
  },
  {
    icon: CalendarDays,
    title: 'Seasonal planning',
    description: 'Winter lay-up, spring commissioning, summer support, all covered.',
  },
  {
    icon: Anchor,
    title: 'Right-sized service',
    description: 'No superyacht overheads. Management that fits how you actually use the boat.',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function ValueGrid() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
            Why Onyx
          </p>
          <h2 className="mt-3 font-sans text-[38px] font-light tracking-[-0.02em] text-ink sm:text-5xl">
            Why owners use us
          </h2>
          <p className="mt-4 text-lg font-light text-slate">
            One contact, honest advice, and specialists we trust.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="show"
          whileInView="show"
          viewport={{ once: true }}
          className="card-grid mt-16"
        >
          {values.map((value) => (
            <motion.div key={value.title} variants={item} className="h-full">
              <Card className="h-full">
                <CardHeader>
                  <value.icon className="mb-4 h-6 w-6 text-ink" strokeWidth={1.5} />
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="card-body">{value.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
