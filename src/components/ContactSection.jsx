import { Mail, Linkedin, Github } from 'lucide-react'
import { motion } from 'framer-motion'
import { GlassCard } from './ui/glass-card'
import { containerVariants, itemVariants } from '../utils/animations'

const ContactSection = ({ title = "Get in Touch", subtitle = "Have questions or feedback? We'd love to hear from you" }) => {
  return (
    <div className="py-24">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            {title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {subtitle}
          </p>
        </motion.div>
        
        <motion.div 
          className="grid gap-8 md:grid-cols-3 max-w-4xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} whileHover={{ y: -4 }}>
            <a href="mailto:sd.sumon.deb.2001@gmail.com?subject=DataFlow Inquiry" className="block">
              <GlassCard className="p-8 text-center h-[240px] flex flex-col justify-between group cursor-pointer">
                <motion.div 
                  className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-primary/30 group-hover:to-primary/20 transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Mail className="h-8 w-8 text-primary" />
                </motion.div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Email Us</h3>
                <p className="text-muted-foreground mb-4">Get support or share feedback</p>
                <span className="text-primary hover:text-primary/80 font-medium">
                  sd.sumon.deb.2001@gmail.com
                </span>
              </GlassCard>
            </a>
          </motion.div>
          
          <motion.div variants={itemVariants} whileHover={{ y: -4 }}>
            <a href="https://www.linkedin.com/in/sumon-deb-742346314/" target="_blank" rel="noopener noreferrer" className="block">
              <GlassCard className="p-8 text-center h-[240px] flex flex-col justify-between group cursor-pointer">
                <motion.div 
                  className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-blue-500/30 group-hover:to-blue-500/20 transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Linkedin className="h-8 w-8 text-blue-500" />
                </motion.div>
                <h3 className="text-xl font-bold mb-3 text-foreground">LinkedIn</h3>
                <p className="text-muted-foreground mb-4">Connect with us professionally</p>
                <span className="text-blue-500 hover:text-blue-500/80 font-medium">
                  Follow Us
                </span>
              </GlassCard>
            </a>
          </motion.div>
          
          <motion.div variants={itemVariants} whileHover={{ y: -4 }}>
            <a href="https://github.com/LazyCr0w" target="_blank" rel="noopener noreferrer" className="block">
              <GlassCard className="p-8 text-center h-[240px] flex flex-col justify-between group cursor-pointer">
                <motion.div 
                  className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-primary/30 group-hover:to-primary/20 transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Github className="h-8 w-8 text-primary" />
                </motion.div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Open Source</h3>
                <p className="text-muted-foreground mb-4">Contribute to the project</p>
                <span className="text-primary hover:text-primary/80 font-medium">
                  View on GitHub
                </span>
              </GlassCard>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default ContactSection