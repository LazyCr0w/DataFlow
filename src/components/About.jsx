import { Shield, Zap, Globe, Code, Sparkles, Users, Award } from 'lucide-react'
import { motion } from 'framer-motion'
import { GlassCard } from './ui/glass-card'
import ContactSection from './ContactSection'

const About = () => {
  const benefits = [
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your data never leaves your browser. All processing happens locally with toast notifications for every action.'
    },
    {
      icon: Zap,
      title: 'Feature Complete',
      description: 'Advanced analytics, 9 chart types, project management, API connectivity, and mobile-responsive design.'
    },
    {
      icon: Globe,
      title: 'Works Everywhere',
      description: 'Fully responsive design that works seamlessly on desktop, tablet, and mobile devices.'
    },
    {
      icon: Code,
      title: 'Modern Stack',
      description: 'Built with React, Vite, Tailwind CSS, Framer Motion, and Chart.js for optimal performance.'
    }
  ]

  return (
    <div className="relative min-h-screen">
      {/* Floating background elements */}
      <motion.div
        className="absolute top-20 right-10 w-32 h-32 rounded-full bg-primary/10 blur-3xl"
        animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-32 left-16 w-24 h-24 rounded-full bg-orange-500/10 blur-2xl"
        animate={{ x: [0, 25, 0], y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, delay: 2 }}
      />
      
      <div className="container mx-auto px-4 py-16">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold bg-gradient-to-r from-primary via-primary to-orange-400 bg-clip-text text-transparent mb-6">
            About DataFlow
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A revolutionary, serverless platform that transforms data analysis and visualization
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <GlassCard className="p-12 mb-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-orange-500/5" />
            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
                <Sparkles className="h-8 w-8 text-primary" />
                What is DataFlow?
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                DataFlow is a comprehensive, client-side data analysis platform featuring 9 chart types, 
                advanced analytics, API connectivity, project management, and mobile-responsive design. 
                Transform your data into actionable insights with professional-grade tools - all while keeping 
                your data completely private and secure.
              </p>
              
              <h3 className="text-2xl font-bold text-foreground mb-6">How it works</h3>
              <div className="grid gap-6 md:grid-cols-2">
                {[
                  { step: '1', text: 'Upload CSV/Excel files or connect to APIs with our drag-and-drop interface' },
                  { step: '2', text: 'Analyze data with interactive tables, inline editing, and comprehensive statistics' },
                  { step: '3', text: 'Create 9 types of customizable charts with fullscreen mode and real-time updates' },
                  { step: '4', text: 'Save projects, export results, and access everything on any device' }
                ].map(({ step, text }, index) => (
                  <motion.div 
                    key={step}
                    className="flex items-start space-x-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground text-sm font-bold">{step}</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          {benefits.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <GlassCard className="p-8 h-full group">
                <motion.div 
                  className="w-14 h-14 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:from-primary/30 group-hover:to-primary/20 transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Icon className="h-7 w-7 text-primary" />
                </motion.div>
                <h4 className="text-xl font-bold text-foreground mb-3">{title}</h4>
                <p className="text-muted-foreground leading-relaxed">{description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Stats section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <GlassCard className="p-12 bg-gradient-to-r from-primary/5 to-orange-500/5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <Users className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold text-foreground mb-2">9</div>
                <div className="text-muted-foreground">Chart Types</div>
              </div>
              <div className="text-center">
                <Award className="h-8 w-8 text-orange-500 mx-auto mb-3" />
                <div className="text-3xl font-bold text-foreground mb-2">100%</div>
                <div className="text-muted-foreground">Client-Side</div>
              </div>
              <div className="text-center">
                <Sparkles className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold text-foreground mb-2">∞</div>
                <div className="text-muted-foreground">Data Privacy</div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
        
        <ContactSection title="Contact Us" subtitle="Questions about DataFlow? We're here to help" />
      </div>
    </div>
  )
}

export default About