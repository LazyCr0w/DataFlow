import { Upload, BarChart3, Table, Download, ArrowRight, Sparkles, Zap, Shield, Save, Smartphone, Maximize, Bell, TrendingUp, PieChart } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from './ui/button'
import { GlassCard } from './ui/glass-card'
import { lazy, Suspense, useMemo } from 'react'
import { containerVariants, itemVariants } from '../utils/animations'

const ContactSection = lazy(() => import('./ContactSection'))

const LandingPage = ({ onGetStarted }) => {
  const features = useMemo(() => [
    {
      icon: Upload,
      title: 'Multiple Data Sources',
      description: 'Upload CSV/Excel files or connect to APIs with drag & drop interface'
    },
    {
      icon: Table,
      title: 'Advanced Analytics',
      description: 'Interactive tables with inline editing, filtering, and comprehensive statistics'
    },
    {
      icon: BarChart3,
      title: '9 Chart Types',
      description: 'Create stunning visualizations with customizable colors, fonts, and animations'
    },
    {
      icon: Download,
      title: 'Smart Export',
      description: 'Export charts as PNG, data as CSV/Excel, or comprehensive PDF reports'
    },
    {
      icon: Save,
      title: 'Project Management',
      description: 'Save and load projects with auto-save functionality and version history'
    },
    {
      icon: Smartphone,
      title: 'Fully Responsive',
      description: 'Works seamlessly on desktop, tablet, and mobile devices'
    },
    {
      icon: Maximize,
      title: 'Fullscreen Charts',
      description: 'Maximize charts for detailed analysis and presentation mode'
    },
    {
      icon: Bell,
      title: 'Smart Notifications',
      description: 'Toast notifications for all actions with elegant animations'
    }
  ], [])



  return (
    <div className="relative overflow-hidden">
      {/* Enhanced Floating Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Floating Chart Icons */}
        <motion.div
          className="absolute top-20 left-10 text-primary/10"
          animate={{ 
            y: [0, -20, 0], 
            rotate: [0, 10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <BarChart3 className="h-16 w-16" />
        </motion.div>
        
        <motion.div
          className="absolute top-40 right-20 text-orange-500/10"
          animate={{ 
            y: [0, 15, 0], 
            rotate: [0, -15, 0],
            x: [0, 10, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <Table className="h-12 w-12" />
        </motion.div>
        
        <motion.div
          className="absolute bottom-32 left-1/4 text-primary/8"
          animate={{ 
            y: [0, -25, 0], 
            rotate: [0, 20, 0],
            opacity: [0.3, 0.8, 0.3]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >
          <Download className="h-20 w-20" />
        </motion.div>
        
        {/* Floating Data Bars */}
        <motion.div
          className="absolute top-60 left-1/3 flex gap-1"
          animate={{ 
            y: [0, -10, 0],
            opacity: [0.2, 0.6, 0.2]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {[8, 15, 12, 20, 6].map((height, i) => (
            <motion.div
              key={i}
              className="bg-primary/20 rounded-sm"
              style={{ width: '4px', height: `${height}px` }}
              animate={{ scaleY: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </motion.div>
        
        {/* Floating Pie Chart Segments */}
        <motion.div
          className="absolute bottom-40 right-1/3"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <div className="relative w-12 h-12">
            <div className="absolute inset-0 rounded-full border-4 border-primary/10 border-t-primary/30" />
            <div className="absolute inset-1 rounded-full border-2 border-orange-500/10 border-r-orange-500/30" />
          </div>
        </motion.div>
        
        {/* Floating Numbers */}
        <motion.div
          className="absolute top-1/3 right-10 text-primary/15 font-mono text-2xl font-bold"
          animate={{ 
            y: [0, -15, 0],
            opacity: [0.3, 0.7, 0.3]
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          42.7%
        </motion.div>
        
        <motion.div
          className="absolute bottom-1/4 left-16 text-orange-500/15 font-mono text-lg font-bold"
          animate={{ 
            x: [0, 10, 0],
            opacity: [0.2, 0.6, 0.2]
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        >
          1,247
        </motion.div>
        
        {/* Floating Grid Pattern */}
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          animate={{ 
            scale: [1, 1.05, 1],
            opacity: [0.05, 0.15, 0.05]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="grid grid-cols-6 gap-2">
            {Array.from({ length: 24 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-2 h-2 bg-primary/20 rounded-sm"
                animate={{ opacity: [0.2, 0.8, 0.2] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.1 }}
              />
            ))}
          </div>
        </motion.div>
        
        {/* Additional Floating Elements */}
        <motion.div
          className="absolute top-16 left-1/2 text-primary/8"
          animate={{ 
            y: [0, -20, 0], 
            rotate: [0, 180, 360],
            scale: [0.8, 1.2, 0.8],
            opacity: [0.25, 0.5, 0.25]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        >
          <Maximize className="h-14 w-14" />
        </motion.div>
        
        <motion.div
          className="absolute bottom-20 left-20 text-orange-500/10"
          animate={{ 
            x: [0, 30, 0], 
            y: [0, -10, 0],
            rotate: [0, -10, 0]
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
        >
          <Save className="h-18 w-18" />
        </motion.div>
        
        <motion.div
          className="absolute top-1/4 left-10 text-primary/8"
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.25, 0.5, 0.25],
            rotate: [0, 45, 0]
          }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <Smartphone className="h-16 w-16" />
        </motion.div>
        
        <motion.div
          className="absolute bottom-1/3 right-10 text-orange-500/8"
          animate={{ 
            y: [0, 20, 0], 
            x: [0, -15, 0],
            scale: [0.9, 1.1, 0.9],
            opacity: [0.25, 0.5, 0.25]
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        >
          <Bell className="h-12 w-12" />
        </motion.div>
        
        {/* More Floating Numbers */}
        <motion.div
          className="absolute top-3/4 left-1/4 text-primary/12 font-mono text-xl font-bold"
          animate={{ 
            y: [0, -12, 0],
            opacity: [0.4, 0.8, 0.4],
            scale: [0.9, 1.1, 0.9]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >
          $2.4K
        </motion.div>
        
        <motion.div
          className="absolute top-1/6 right-1/4 text-orange-500/12 font-mono text-lg font-bold"
          animate={{ 
            x: [0, 8, 0],
            opacity: [0.3, 0.7, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 3.5 }}
        >
          +15.3%
        </motion.div>
        
        <motion.div
          className="absolute bottom-1/6 left-1/3 text-primary/10 font-mono text-sm font-bold"
          animate={{ 
            y: [0, -8, 0],
            opacity: [0.2, 0.6, 0.2]
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.8 }}
        >
          94.7%
        </motion.div>
        
        {/* Additional Data Visualizations */}
        <motion.div
          className="absolute top-1/3 right-1/3 flex gap-1"
          animate={{ 
            y: [0, -8, 0],
            opacity: [0.15, 0.4, 0.15]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        >
          {[12, 8, 16, 4, 18, 10].map((height, i) => (
            <motion.div
              key={i}
              className="bg-orange-500/25 rounded-sm"
              style={{ width: '3px', height: `${height}px` }}
              animate={{ scaleY: [1, 1.8, 1] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
            />
          ))}
        </motion.div>
        
        <motion.div
          className="absolute bottom-1/2 left-1/6 flex gap-1"
          animate={{ 
            x: [0, 5, 0],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2.2 }}
        >
          {[6, 14, 9, 22, 11, 17, 8].map((height, i) => (
            <motion.div
              key={i}
              className="bg-primary/20 rounded-sm"
              style={{ width: '2px', height: `${height}px` }}
              animate={{ scaleY: [1, 1.4, 1] }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 0.4 }}
            />
          ))}
        </motion.div>
        
        {/* Floating Dots Pattern */}
        <motion.div
          className="absolute top-1/5 left-2/3"
          animate={{ 
            rotate: [0, 180, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 bg-primary/15 rounded-full"
                animate={{ opacity: [0.3, 0.9, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.15 }}
              />
            ))}
          </div>
        </motion.div>
        
        <motion.div
          className="absolute bottom-1/4 right-1/6"
          animate={{ 
            y: [0, -12, 0],
            opacity: [0.1, 0.25, 0.1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        >
          <div className="grid grid-cols-4 gap-1">
            {Array.from({ length: 16 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-1 h-1 bg-orange-500/20 rounded-full"
                animate={{ opacity: [0.2, 0.7, 0.2] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.08 }}
              />
            ))}
          </div>
        </motion.div>
      </div>
      
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-24 relative z-10">
        <motion.div 
          className="text-center space-y-12 relative"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Local floating elements */}
          <motion.div
            className="absolute -top-10 left-1/4 w-4 h-4 bg-primary/30 rounded-full blur-sm will-change-transform"
            animate={{ y: [-10, 10, -10], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute top-20 right-1/3 w-3 h-3 bg-accent/40 rounded-full blur-sm will-change-transform"
            animate={{ y: [10, -10, 10], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1, ease: "linear" }}
          />
          <motion.div className="flex justify-center" variants={itemVariants}>
            <motion.div 
              className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-primary via-primary to-primary/80 shadow-2xl"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/20 to-transparent" />
              <BarChart3 className="h-12 w-12 text-primary-foreground relative z-10" />
              <motion.div
                className="absolute inset-0 rounded-3xl border border-white/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
          </motion.div>
        
          <motion.div className="space-y-6" variants={itemVariants}>
            <h1 className="text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
              <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
                Transform Data into
              </span>
              <br />
              <motion.span 
                className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                Insights
              </motion.span>
            </h1>
            
            <motion.p 
              className="mx-auto max-w-3xl text-xl text-muted-foreground/80 leading-relaxed"
              variants={itemVariants}
            >
              Experience the future of data analytics with our 
              <span className="font-semibold text-foreground"> powerful platform</span> that transforms 
              your CSV and Excel files into stunning visualizations and actionable insights.
            </motion.p>
            
            <motion.div 
              className="flex items-center justify-center gap-8 text-sm text-muted-foreground"
              variants={itemVariants}
            >
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                <span>100% Private</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" />
                <span>Lightning Fast</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <span>Feature-Rich</span>
              </div>
            </motion.div>
          </motion.div>
        
          <motion.div 
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              onClick={onGetStarted} 
              size="lg" 
              className="text-xl px-12 py-6 h-auto bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-2xl hover:shadow-primary/25"
            >
              Start Your Journey
              <ArrowRight className="ml-3 h-6 w-6" />
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Features Grid */}
      <div className="py-24 bg-gradient-to-b from-transparent via-muted/20 to-transparent">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Powerful Features
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to transform your data into actionable insights
            </p>
          </motion.div>
          
          <motion.div 
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {features.map(({ icon: Icon, title, description }, index) => (
              <motion.div
                key={title}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
              >
                <GlassCard className="text-center h-full p-8 group">
                  <motion.div 
                    className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 mb-6 group-hover:from-primary/30 group-hover:to-primary/20 transition-all duration-300"
                    whileHover={{ scale: 1.1, rotate: 10 }}
                  >
                    <Icon className="h-8 w-8 text-primary" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <GlassCard className="p-16 text-center relative overflow-hidden">
              {/* Background pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]" />
              
              <div className="relative z-10">
                <motion.h2 
                  className="text-4xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  Ready to unlock your data's potential?
                </motion.h2>
                <motion.p 
                  className="text-xl text-muted-foreground/80 mb-10 max-w-3xl mx-auto leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  Join thousands of data enthusiasts who trust DataFlow for their analytics needs. 
                  No setup required, no data leaves your browser, and results in seconds.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    onClick={onGetStarted} 
                    size="lg"
                    className="text-xl px-12 py-6 h-auto bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-2xl hover:shadow-primary/25"
                  >
                    Start Analyzing Now
                    <Sparkles className="ml-3 h-6 w-6" />
                  </Button>
                </motion.div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
      
      <Suspense fallback={<div className="py-24" />}>
        <ContactSection />
      </Suspense>
    </div>
  )
}

export default LandingPage