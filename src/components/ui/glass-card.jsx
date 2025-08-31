import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export const GlassCard = ({ children, className, ...props }) => {
  return (
    <motion.div
      className={cn(
        "backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl",
        "hover:bg-white/15 transition-all duration-300",
        className
      )}
      whileHover={{ y: -2 }}
      {...props}
    >
      {children}
    </motion.div>
  )
}