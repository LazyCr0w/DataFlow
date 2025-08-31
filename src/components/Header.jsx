import { BarChart3, Upload, Table, TrendingUp, Download, Home, Info, Save, FolderOpen, Clock, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from './ui/button'
import { GlassCard } from './ui/glass-card'
import { cn } from '../lib/utils'
import { useState } from 'react'

const Header = ({ currentView, setCurrentView, projectName, onSaveProject, onLoadProject, getSavedProjects }) => {
  const [showProjectMenu, setShowProjectMenu] = useState(false)
  const [showSaveDialog, setShowSaveDialog] = useState(false)
  const [newProjectName, setNewProjectName] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'upload', label: 'Upload', icon: Upload },
    { id: 'table', label: 'Data', icon: Table },
    { id: 'charts', label: 'Charts', icon: TrendingUp },
    { id: 'export', label: 'Export', icon: Download },
    { id: 'about', label: 'About', icon: Info },
  ]

  return (
    <motion.header 
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/5 backdrop-blur-xl supports-[backdrop-filter]:bg-white/5"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container flex h-20 items-center">
        <motion.div 
          className="flex items-center space-x-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <motion.div 
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-lg"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <BarChart3 className="h-6 w-6 text-primary-foreground" />
          </motion.div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">DataFlow</h1>
        </motion.div>
        
        <motion.nav 
          className="ml-auto hidden lg:flex items-center space-x-2"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {navItems.map(({ id, label, icon: Icon }, index) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant={currentView === id ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setCurrentView(id)}
                  className="flex items-center space-x-2"
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden xl:inline">{label}</span>
                </Button>
              </motion.div>
            </motion.div>
          ))}
        </motion.nav>
        
        <Button
          variant="ghost"
          size="sm"
          className="ml-auto lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
        
        {/* Project Management */}
        {(projectName || onSaveProject) && (
          <motion.div 
            className="ml-3 lg:ml-6 hidden lg:flex items-center gap-2 lg:gap-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
          >
            {projectName && (
              <span className="text-xs lg:text-sm text-muted-foreground px-2 lg:px-3 py-1 bg-white/5 rounded-lg truncate max-w-32">
                {projectName}
              </span>
            )}
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowSaveDialog(true)}
              className="bg-white/5 border-white/20 hover:bg-white/10"
            >
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
            
            <div className="relative">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowProjectMenu(!showProjectMenu)}
                className="bg-white/5 border-white/20 hover:bg-white/10"
              >
                <FolderOpen className="h-4 w-4 mr-2" />
                Projects
              </Button>
              
              <AnimatePresence>
                {showProjectMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 top-12 w-64 z-50"
                  >
                    <GlassCard className="p-4">
                      <div className="space-y-2 max-h-64 overflow-y-auto">
                        {getSavedProjects && getSavedProjects().map((project) => (
                          <div key={project.name} className="flex items-center justify-between p-2 rounded hover:bg-white/5">
                            <div className="flex-1">
                              <div className="text-sm font-medium text-foreground">{project.name}</div>
                              <div className="text-xs text-muted-foreground flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {new Date(project.timestamp).toLocaleDateString()}
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                onLoadProject(project.name)
                                setShowProjectMenu(false)
                              }}
                            >
                              Load
                            </Button>
                          </div>
                        ))}
                        {getSavedProjects && getSavedProjects().length === 0 && (
                          <div className="text-center text-muted-foreground py-4">
                            No saved projects
                          </div>
                        )}
                      </div>
                    </GlassCard>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </div>
      
      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-white/10 bg-white/5 backdrop-blur-xl"
          >
            <div className="container px-4 py-4">
              <div className="grid grid-cols-2 gap-2">
                {navItems.map(({ id, label, icon: Icon }) => (
                  <Button
                    key={id}
                    variant={currentView === id ? "default" : "ghost"}
                    size="sm"
                    onClick={() => {
                      setCurrentView(id)
                      setMobileMenuOpen(false)
                    }}
                    className="flex items-center justify-start space-x-2 w-full"
                  >
                    <Icon className="h-4 w-4" />
                    <span>{label}</span>
                  </Button>
                ))}
              </div>
              {(projectName || onSaveProject) && (
                <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2">
                  {projectName && (
                    <span className="text-sm text-muted-foreground px-3 py-1 bg-white/5 rounded-lg text-center">
                      {projectName}
                    </span>
                  )}
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowSaveDialog(true)}
                      className="flex-1 bg-white/5 border-white/20 hover:bg-white/10"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                    <div className="flex-1 relative">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowProjectMenu(!showProjectMenu)}
                        className="w-full bg-white/5 border-white/20 hover:bg-white/10"
                      >
                        <FolderOpen className="h-4 w-4 mr-2" />
                        Projects
                      </Button>
                      
                      <AnimatePresence>
                        {showProjectMenu && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute left-0 top-12 w-full z-50"
                          >
                            <GlassCard className="p-4">
                              <div className="space-y-2 max-h-48 overflow-y-auto">
                                {getSavedProjects && getSavedProjects().map((project) => (
                                  <div key={project.name} className="flex items-center justify-between p-2 rounded hover:bg-white/5">
                                    <div className="flex-1">
                                      <div className="text-sm font-medium text-foreground">{project.name}</div>
                                      <div className="text-xs text-muted-foreground flex items-center gap-1">
                                        <Clock className="h-3 w-3" />
                                        {new Date(project.timestamp).toLocaleDateString()}
                                      </div>
                                    </div>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={() => {
                                        onLoadProject(project.name)
                                        setShowProjectMenu(false)
                                        setMobileMenuOpen(false)
                                      }}
                                    >
                                      Load
                                    </Button>
                                  </div>
                                ))}
                                {getSavedProjects && getSavedProjects().length === 0 && (
                                  <div className="text-center text-muted-foreground py-4">
                                    No saved projects
                                  </div>
                                )}
                              </div>
                            </GlassCard>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Save Dialog */}
      <AnimatePresence>
        {showSaveDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
            onClick={() => setShowSaveDialog(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md"
            >
              <GlassCard className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-4">Save Project</h3>
                <input
                  type="text"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  placeholder={projectName || "Enter project name"}
                  className="w-full p-3 rounded-lg bg-card/50 border border-white/20 text-foreground placeholder-muted-foreground focus:border-primary/50 focus:outline-none mb-4"
                  autoFocus
                />
                <div className="flex gap-3">
                  <Button
                    onClick={() => setShowSaveDialog(false)}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => {
                      const name = newProjectName.trim() || projectName
                      if (name && onSaveProject && onSaveProject(name)) {
                        setShowSaveDialog(false)
                        setNewProjectName('')
                      }
                    }}
                    className="flex-1 bg-gradient-to-r from-primary to-primary/90"
                  >
                    Save
                  </Button>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Header