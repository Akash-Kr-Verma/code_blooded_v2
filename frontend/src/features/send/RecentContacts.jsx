import { motion } from 'framer-motion'
import { ContactChip } from '@/components/ui/ContactChip'
import { recentSendContacts } from '@/features/send/data/recentContacts'
import { fadeUp, staggerContainer } from '@/lib/motion'

export function RecentContacts({ selectedId, onSelect }) {
  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="mb-5"
    >
      <motion.h2 variants={fadeUp} className="mb-3 text-sm font-semibold text-white/80">
        Recent
      </motion.h2>
      <motion.div
        variants={fadeUp}
        className="page-bleed flex gap-4 overflow-x-auto pb-1 scrollbar-none"
      >
        {recentSendContacts.map((contact) => (
          <ContactChip
            key={contact.id}
            name={contact.name}
            initial={contact.initial}
            color={contact.color}
            selected={selectedId === contact.id}
            onClick={() => onSelect(contact)}
          />
        ))}
      </motion.div>
    </motion.section>
  )
}
