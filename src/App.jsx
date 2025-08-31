import { useState, useRef, useEffect, memo, lazy, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import LandingPage from './components/LandingPage'
import { ToastContainer, useToast } from './components/ui/toast'

// Lazy load heavy components
const FileUpload = lazy(() => import('./components/FileUpload'))
const DataTable = lazy(() => import('./components/DataTable'))
const ChartView = lazy(() => import('./components/ChartView'))
const ExportPanel = lazy(() => import('./components/ExportPanel'))
const About = lazy(() => import('./components/About'))

const App = memo(function App() {
  const [currentView, setCurrentView] = useState('home')
  const [data, setData] = useState(null)
  const chartRef = useRef(null)
  const [hasChart, setHasChart] = useState(false)
  const [chartImageData, setChartImageData] = useState(null)
  const [analysisData, setAnalysisData] = useState(null)
  const [projectName, setProjectName] = useState('')
  const { toasts, removeToast, toast } = useToast()
  
  // Auto-save project data
  useEffect(() => {
    if (data && projectName) {
      const projectData = {
        name: projectName,
        data,
        analysisData,
        timestamp: new Date().toISOString()
      }
      localStorage.setItem(`dataflow_project_${projectName}`, JSON.stringify(projectData))
    }
  }, [data, analysisData, projectName])
  
  // Load project
  const loadProject = (name) => {
    const saved = localStorage.getItem(`dataflow_project_${name}`)
    if (saved) {
      const project = JSON.parse(saved)
      setData(project.data)
      setAnalysisData(project.analysisData)
      setProjectName(project.name)
      setCurrentView('table')
      toast.success(`Project "${name}" loaded successfully!`)
    } else {
      toast.error('Failed to load project')
    }
  }
  
  // Save current project
  const saveProject = (name) => {
    if (data) {
      setProjectName(name)
      const projectData = {
        name,
        data,
        analysisData,
        timestamp: new Date().toISOString()
      }
      localStorage.setItem(`dataflow_project_${name}`, JSON.stringify(projectData))
      toast.success(`Project "${name}" saved successfully!`)
      return true
    }
    toast.error('No data to save')
    return false
  }
  
  // Get saved projects
  const getSavedProjects = () => {
    const projects = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key?.startsWith('dataflow_project_')) {
        const project = JSON.parse(localStorage.getItem(key))
        projects.push(project)
      }
    }
    return projects.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
  }
  
  const handleDataUpdate = (updatedData) => {
    setData(updatedData)
  }
  
  const handleDataLoad = (newData) => {
    setData(newData)
    if (!projectName) {
      const timestamp = new Date().toLocaleString().replace(/[/,:]/g, '-')
      setProjectName(`Project_${timestamp}`)
    }
    toast.success('Data loaded successfully!')
  }

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 }
  }

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.5
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Global animated background */}
      <div className="fixed inset-0 bg-gradient-to-br from-emerald-950/20 via-background to-orange-950/10" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.15),transparent_50%)]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(251,146,60,0.1),transparent_50%)]" />
      
      {/* Animated mesh gradient */}
      <motion.div
        className="fixed inset-0 opacity-20"
        style={{
          background: 'conic-gradient(from 0deg at 50% 50%, #10b981, #f59e0b, #ef4444, #8b5cf6, #10b981)'
        }}
        animate={{
          rotate: 360
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      <div className="relative z-10 min-h-screen bg-background/80 backdrop-blur-3xl">
        <Header 
          currentView={currentView} 
          setCurrentView={setCurrentView}
          projectName={projectName}
          onSaveProject={saveProject}
          onLoadProject={loadProject}
          getSavedProjects={getSavedProjects}
        />
      
      <main className="container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <motion.div
              key="home"
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <LandingPage onGetStarted={() => setCurrentView('upload')} />
            </motion.div>
          )}
          
          {currentView === 'upload' && (
            <motion.div
              key="upload"
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <Suspense fallback={<div className="flex items-center justify-center min-h-[400px]">Loading...</div>}>
                <FileUpload onDataLoad={handleDataLoad} onViewChange={setCurrentView} toast={toast} />
              </Suspense>
            </motion.div>
          )}
          
          {currentView === 'table' && (
            <motion.div
              key="table"
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <Suspense fallback={<div className="flex items-center justify-center min-h-[400px]">Loading...</div>}>
                <DataTable data={data} onNavigate={setCurrentView} onDataUpdate={handleDataUpdate} onAnalysisUpdate={setAnalysisData} />
              </Suspense>
            </motion.div>
          )}
          
          {currentView === 'charts' && (
            <motion.div
              key="charts"
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <Suspense fallback={<div className="flex items-center justify-center min-h-[400px]">Loading...</div>}>
                <ChartView data={data} chartRef={chartRef} onNavigate={setCurrentView} setHasChart={setHasChart} setChartImageData={setChartImageData} />
              </Suspense>
            </motion.div>
          )}
          
          {currentView === 'export' && (
            <motion.div
              key="export"
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <Suspense fallback={<div className="flex items-center justify-center min-h-[400px]">Loading...</div>}>
                <ExportPanel data={data} chartRef={chartRef} hasChart={hasChart} chartImageData={chartImageData} analysisData={analysisData} />
              </Suspense>
            </motion.div>
          )}
          
          {currentView === 'about' && (
            <motion.div
              key="about"
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <Suspense fallback={<div className="flex items-center justify-center min-h-[400px]">Loading...</div>}>
                <About />
              </Suspense>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      </div>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  )
})

export default App