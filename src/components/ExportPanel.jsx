import { Download, FileText, Image, FileSpreadsheet, Sparkles, CheckCircle, Settings } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from './ui/glass-card'
import { Button } from './ui/button'
import { exportToCSV, exportToExcel, exportToPDF } from '../utils/exportUtils'

const ExportPanel = ({ data, chartRef, hasChart, chartImageData, analysisData }) => {
  const [selectedAnalysis, setSelectedAnalysis] = useState({
    basicStats: true,
    trendAnalysis: true,
    dataValidation: true,
    enhancedStats: true
  })
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <Download className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No Data Available
          </h3>
          <p className="text-gray-600">
            Please upload a file to export your data
          </p>
        </div>
      </div>
    )
  }
  const exportOptions = [
    {
      id: 'csv',
      label: 'Export as CSV',
      description: 'Download your data as a CSV file',
      icon: FileText,
      action: () => exportToCSV(data, 'dashboard-data')
    },
    {
      id: 'excel',
      label: 'Export as Excel',
      description: 'Download your data as an Excel file',
      icon: FileSpreadsheet,
      action: () => exportToExcel(data, 'dashboard-data')
    },
    {
      id: 'pdf',
      label: 'Export as PDF',
      description: 'Download your data as a PDF report',
      icon: FileText,
      action: () => exportToPDF(data, 'dashboard-report', chartImageData, analysisData, selectedAnalysis)
    },
    {
      id: 'chart-png',
      label: 'Export Chart as PNG',
      description: 'Download your charts as PNG images',
      icon: Image,
      action: () => {
        if (chartImageData) {
          try {
            const link = document.createElement('a')
            link.download = 'chart-export.png'
            link.href = chartImageData
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
          } catch (error) {
            console.error('PNG export failed:', error)
            alert('Chart export failed. Please try again.')
          }
        } else {
          alert('No chart available to export. Please create a chart first in the Charts page.')
        }
      }
    }
  ]

  return (
    <div className="relative min-h-screen">
      {/* Floating background elements */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary/10 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-32 right-16 w-24 h-24 rounded-full bg-orange-500/10 blur-2xl"
        animate={{ x: [0, -25, 0], y: [0, 15, 0] }}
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
            Export Your Data
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Transform your analyzed data into professional formats ready for sharing and presentation
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {exportOptions.map(({ id, label, description, icon: Icon, action }, index) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <GlassCard className="p-8 h-full group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="flex items-start space-x-6">
                    <motion.div 
                      className="flex-shrink-0"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/20 transition-all duration-300">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                    </motion.div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-bold text-foreground mb-3">
                        {label}
                      </h3>
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {description}
                      </p>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          onClick={action}
                          className="bg-gradient-to-r from-primary to-orange-500 hover:from-primary/90 hover:to-orange-500/90"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <GlassCard className="p-8 bg-gradient-to-r from-primary/5 to-orange-500/5">
            <div className="flex items-start space-x-4">
              <motion.div 
                className="flex-shrink-0"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, type: "spring" }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
              </motion.div>
              <div>
                <h4 className="text-lg font-bold text-foreground mb-2 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Export Information
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  Your dataset contains <span className="font-semibold text-foreground">{data?.length || 0} rows</span> of processed data. 
                  All export formats will include your current filtered and sorted results with full formatting preservation.
                </p>
                
                {analysisData && (
                  <motion.div 
                    className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-orange-500/10 border border-primary/30 backdrop-blur-sm"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <motion.div 
                        className="w-10 h-10 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <Settings className="h-5 w-5 text-primary" />
                      </motion.div>
                      <div>
                        <h4 className="text-lg font-bold text-foreground">PDF Analysis Options</h4>
                        <p className="text-xs text-muted-foreground">Select which analysis sections to include</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { key: 'basicStats', label: 'Basic Statistics', desc: 'Min, max, average, median' },
                        { key: 'trendAnalysis', label: 'Trend Analysis', desc: 'Growth rate, moving averages' },
                        { key: 'dataValidation', label: 'Data Validation', desc: 'Quality score, duplicates' },
                        { key: 'enhancedStats', label: 'Enhanced Statistics', desc: 'Std dev, percentiles, mode' }
                      ].map(({ key, label, desc }) => (
                        <motion.label 
                          key={key}
                          className="flex items-start space-x-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-200 cursor-pointer group border border-white/10 hover:border-primary/30"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <input
                            type="checkbox"
                            checked={selectedAnalysis[key]}
                            onChange={(e) => setSelectedAnalysis({...selectedAnalysis, [key]: e.target.checked})}
                            className="mt-1 rounded border-primary/30 text-primary focus:ring-primary/50 focus:ring-2 bg-card/50 transition-all"
                          />
                          <div className="flex-1">
                            <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{label}</div>
                            <div className="text-xs text-muted-foreground mt-1">{desc}</div>
                          </div>
                        </motion.label>
                      ))}
                    </div>
                    
                    <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                      <span>{Object.values(selectedAnalysis).filter(Boolean).length} of 4 sections selected</span>
                      <button
                        onClick={() => setSelectedAnalysis({ basicStats: true, trendAnalysis: true, dataValidation: true, enhancedStats: true })}
                        className="text-primary hover:text-primary/80 font-medium transition-colors"
                      >
                        Select All
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  )
}

export default ExportPanel