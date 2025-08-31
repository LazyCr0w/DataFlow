import { useState } from 'react'
import { Upload, FileText, Database, Sparkles, AlertCircle, CheckCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { GlassCard } from './ui/glass-card'
import { cn } from '../lib/utils'
import { parseFile } from '../utils/fileParser'
import DataSources from './DataSources'

const FileUpload = ({ onDataLoad, onViewChange, toast }) => {
  const [dragActive, setDragActive] = useState(false)
  const [loading, setLoading] = useState(false)

  const [success, setSuccess] = useState(false)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFileInput = (e) => {
    const files = e.target.files
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFile = async (file) => {
    setLoading(true)
    setSuccess(false)
    
    try {
      const data = await parseFile(file)
      if (data.length === 0) {
        throw new Error('The file appears to be empty')
      }
      
      setSuccess(true)
      onDataLoad(data)
      
      setTimeout(() => {
        onViewChange('table')
      }, 1500)
    } catch (err) {
      toast.error(err.message, 'Upload Failed')
    } finally {
      setLoading(false)
    }
  }

  const loadSampleData = () => {
    // Sample data for demo
    const sampleData = [
      { name: 'John', age: 30, city: 'New York', salary: 50000 },
      { name: 'Jane', age: 25, city: 'Los Angeles', salary: 60000 },
      { name: 'Bob', age: 35, city: 'Chicago', salary: 55000 },
    ]
    onDataLoad(sampleData)
    onViewChange('table')
  }

  return (
    <div className="relative min-h-screen">
      {/* Floating background elements */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary/10 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-24 h-24 rounded-full bg-orange-500/10 blur-2xl"
        animate={{ x: [0, -25, 0], y: [0, 15, 0] }}
        transition={{ duration: 6, repeat: Infinity, delay: 2 }}
      />
      
      <motion.div 
        className="container mx-auto max-w-5xl px-4 py-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div 
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-primary via-primary to-orange-400 bg-clip-text text-transparent">
            Upload Your Data
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transform your CSV and Excel files into powerful insights with our advanced analytics engine
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <GlassCard
            className={cn(
              "relative border-2 border-dashed p-16 text-center transition-all cursor-pointer group overflow-hidden",
              dragActive ? "border-primary/50 bg-primary/10" : "border-muted-foreground/20 hover:border-primary/30"
            )}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 space-y-8">
              <motion.div 
                className="flex justify-center"
                animate={dragActive ? { scale: 1.1 } : { scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div 
                  className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 group-hover:from-primary/30 group-hover:to-primary/20"
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent" />
                  <Upload className="h-10 w-10 text-primary relative z-10" />
                  <motion.div
                    className="absolute inset-0 rounded-2xl border border-primary/20"
                    animate={{ rotate: dragActive ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </motion.div>
              
              <motion.div 
                className="space-y-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-foreground">
                      Processing your file...
                    </h3>
                    <p className="text-muted-foreground text-lg">
                      Please wait while we analyze your data
                    </p>
                  </>
                ) : success ? (
                  <>
                    <CheckCircle className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-foreground">
                      File uploaded successfully!
                    </h3>
                    <p className="text-muted-foreground text-lg">
                      Redirecting to data table...
                    </p>
                  </>
                ) : (
                  <>
                    <h3 className="text-2xl font-bold text-foreground">
                      Drop your files here
                    </h3>
                    <p className="text-muted-foreground text-lg">
                      or click anywhere to browse your computer
                    </p>
                  </>
                )}
              </motion.div>
              
              {!loading && !success && (
                <input
                  type="file"
                  accept=".csv,.xlsx,.xls"
                  onChange={handleFileInput}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              )}
              
              <motion.div 
                className="flex justify-center gap-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.4 }}
              >
                <motion.div 
                  className="flex items-center gap-3 rounded-xl bg-card/50 backdrop-blur-sm px-4 py-3 shadow-lg border border-primary/10"
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  <FileText className="h-5 w-5 text-primary" />
                  <span className="font-medium text-foreground">CSV Files</span>
                </motion.div>
                <motion.div 
                  className="flex items-center gap-3 rounded-xl bg-card/50 backdrop-blur-sm px-4 py-3 shadow-lg border border-orange-500/10"
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  <Database className="h-5 w-5 text-orange-500" />
                  <span className="font-medium text-foreground">Excel Files</span>
                </motion.div>
              </motion.div>
            </div>
          </GlassCard>
      </motion.div>

      <motion.div 
        className="mt-12 text-center space-y-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <p className="text-muted-foreground">Don't have data? Try our sample dataset to explore features</p>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button 
            onClick={loadSampleData} 
            variant="outline" 
            size="lg"
            className="bg-gradient-to-r from-primary/10 to-orange-500/10 border-primary/20 hover:border-primary/40"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Load Sample Data
          </Button>
        </motion.div>
        </motion.div>
        

        
        {/* Data Sources Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16"
        >
          <DataSources onDataLoad={onDataLoad} onViewChange={onViewChange} toast={toast} />
        </motion.div>
      </motion.div>
    </div>
  )
}

export default FileUpload