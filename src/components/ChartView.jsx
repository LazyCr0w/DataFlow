import React, { useState, useEffect, forwardRef } from 'react'
import { BarChart, LineChart, PieChart, Settings, Sparkles, TrendingUp, AreaChart, ScatterChart, Activity, Palette, Type, Save, Filter, Layers, Zap, RefreshCw, Play, Pause, ChevronDown, ChevronUp, Maximize, Minimize } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { GlassCard } from './ui/glass-card'
import { Button } from './ui/button'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Bar, Line, Pie, Doughnut, Radar, PolarArea, Scatter, Bubble } from 'react-chartjs-2'
import { generateChartData, getChartOptions } from '../utils/chartUtils'

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const ChartView = ({ data, chartRef, onNavigate, setHasChart, setChartImageData }) => {
  const [selectedColumns, setSelectedColumns] = useState([])
  const [chartType, setChartType] = useState('bar')
  const [chartData, setChartData] = useState(null)
  const [labelColumns, setLabelColumns] = useState([])
  const [dataFilter, setDataFilter] = useState('')
  const [aggregationType, setAggregationType] = useState('none')
  const [animationEnabled, setAnimationEnabled] = useState(true)
  const [isRealTime, setIsRealTime] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)
  const [showColumns, setShowColumns] = useState(true)
  const [showTypography, setShowTypography] = useState(false)
  const [showColors, setShowColors] = useState(false)
  const [showAnimation, setShowAnimation] = useState(false)
  const [showThemes, setShowThemes] = useState(false)
  const [showBasic, setShowBasic] = useState(true)
  const [showCircular, setShowCircular] = useState(false)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [isMaximized, setIsMaximized] = useState(false)
  const [customization, setCustomization] = useState({
    title: '',
    titleFont: 'Arial',
    titleSize: 18,
    titleColor: '#ffffff',
    labelFont: 'Arial',
    labelSize: 12,
    labelColor: '#a1a1aa',
    colors: ['#10b981', '#fb923c', '#8b5cf6', '#ef4444', '#3b82f6'],
    backgroundColor: 'rgba(0,0,0,0.1)',
    showGrid: true,
    gridColor: '#374151',
    animation: {
      duration: 1000,
      easing: 'easeInOutQuart'
    },
    interaction: {
      intersect: false,
      mode: 'index'
    }
  })

  if (!data || data.length === 0) {
    return (
      <div className="relative min-h-screen">
        <motion.div
          className="absolute top-16 left-16 w-28 h-28 rounded-full bg-primary/10 blur-3xl"
          animate={{ x: [0, 20, 0], y: [0, -25, 0] }}
          transition={{ duration: 9, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-20 h-20 rounded-full bg-orange-500/10 blur-2xl"
          animate={{ x: [0, -15, 0], y: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 3 }}
        />
        
        <div className="container mx-auto px-4 py-16">
          <motion.div 
            className="flex items-center justify-center min-h-[60vh]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard className="p-16 text-center max-w-lg">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", duration: 0.8 }}
              >
                <TrendingUp className="mx-auto h-16 w-16 text-primary mb-6" />
              </motion.div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                No Data Available
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Upload your data to unlock powerful visualizations and create stunning charts that bring your insights to life
              </p>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    )
  }

  const allColumns = Object.keys(data[0])
  const numericColumns = allColumns.filter(col => {
    return data.some(row => !isNaN(row[col]) && row[col] !== '')
  })
  const textColumns = allColumns.filter(col => {
    return data.some(row => isNaN(row[col]) && row[col] !== '')
  })
  
  const chartTypes = [
    { id: 'bar', label: 'Bar Chart', icon: BarChart, category: 'basic' },
    { id: 'line', label: 'Line Chart', icon: LineChart, category: 'basic' },
    { id: 'area', label: 'Area Chart', icon: AreaChart, category: 'basic' },
    { id: 'pie', label: 'Pie Chart', icon: PieChart, category: 'circular' },
    { id: 'doughnut', label: 'Doughnut', icon: PieChart, category: 'circular' },
    { id: 'polarArea', label: 'Polar Area', icon: TrendingUp, category: 'circular' },
    { id: 'radar', label: 'Radar Chart', icon: Activity, category: 'advanced' },
    { id: 'scatter', label: 'Scatter Plot', icon: ScatterChart, category: 'advanced' },
    { id: 'bubble', label: 'Bubble Chart', icon: ScatterChart, category: 'advanced' },
  ]

  const chartTemplates = [
    {
      id: 'sales-dashboard',
      name: 'Sales Dashboard',
      type: 'bar',
      colors: ['#10b981', '#fb923c', '#8b5cf6'],
      title: 'Sales Performance',
      showGrid: true
    },
    {
      id: 'trend-analysis',
      name: 'Trend Analysis',
      type: 'line',
      colors: ['#3b82f6', '#06b6d4', '#8b5cf6'],
      title: 'Trend Over Time',
      showGrid: true
    },
    {
      id: 'market-share',
      name: 'Market Share',
      type: 'pie',
      colors: ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6'],
      title: 'Market Distribution',
      showGrid: false
    }
  ]

  // Filter and aggregate data
  const processedData = React.useMemo(() => {
    if (!data) return data
    
    let filtered = data
    if (dataFilter) {
      filtered = data.filter(row => 
        Object.values(row).some(value => 
          String(value).toLowerCase().includes(dataFilter.toLowerCase())
        )
      )
    }
    
    if (aggregationType === 'none') return filtered
    
    // Simple aggregation by first label column
    if (labelColumns.length > 0 && selectedColumns.length > 0) {
      const groupBy = labelColumns[0]
      const aggregated = {}
      
      filtered.forEach(row => {
        const key = row[groupBy]
        if (!aggregated[key]) {
          aggregated[key] = { [groupBy]: key }
          selectedColumns.forEach(col => {
            aggregated[key][col] = 0
          })
        }
        
        selectedColumns.forEach(col => {
          const value = Number(row[col]) || 0
          if (aggregationType === 'sum') {
            aggregated[key][col] += value
          } else if (aggregationType === 'avg') {
            aggregated[key][col] = (aggregated[key][col] + value) / 2
          } else if (aggregationType === 'max') {
            aggregated[key][col] = Math.max(aggregated[key][col], value)
          }
        })
      })
      
      return Object.values(aggregated)
    }
    
    return filtered
  }, [data, dataFilter, aggregationType, labelColumns, selectedColumns])

  useEffect(() => {
    if (selectedColumns.length > 0 && labelColumns.length > 0) {
      const newChartData = generateChartData(processedData, selectedColumns, chartType, labelColumns, customization)
      setChartData(newChartData)
      setHasChart(true)
      
      // Capture chart image after a short delay to ensure chart is rendered
      setTimeout(() => {
        if (chartRef?.current?.canvas) {
          const imageData = chartRef.current.canvas.toDataURL('image/png', 1.0)
          setChartImageData(imageData)
        }
      }, animationEnabled ? customization.animation.duration + 100 : 100)
    } else {
      setChartData(null)
      setHasChart(false)
      setChartImageData(null)
    }
  }, [processedData, selectedColumns, chartType, labelColumns, customization, setHasChart, setChartImageData, chartRef, animationEnabled])

  // Real-time data simulation
  useEffect(() => {
    if (!isRealTime || !chartData) return
    
    const interval = setInterval(() => {
      if (chartRef?.current && selectedColumns.length > 0) {
        const chart = chartRef.current
        chart.data.datasets.forEach(dataset => {
          dataset.data = dataset.data.map(value => {
            const variation = (Math.random() - 0.5) * 0.1 * value
            return Math.max(0, value + variation)
          })
        })
        chart.update('none')
      }
    }, 2000)
    
    return () => clearInterval(interval)
  }, [isRealTime, chartData, selectedColumns, chartRef])

  const applyTemplate = (template) => {
    setChartType(template.type)
    setCustomization(prev => ({
      ...prev,
      title: template.title,
      colors: template.colors,
      showGrid: template.showGrid
    }))
  }

  const renderChart = () => {
    if (!chartData) return null

    const options = getChartOptions(chartType, {
      ...customization,
      animation: animationEnabled ? customization.animation : false
    })
    const commonProps = {
      data: chartData,
      options
    }

    switch (chartType) {
      case 'bar':
        return <Bar {...commonProps} ref={chartRef} />
      case 'line':
        return <Line {...commonProps} ref={chartRef} />
      case 'area':
        return <Line {...commonProps} ref={chartRef} />
      case 'pie':
        return <Pie {...commonProps} ref={chartRef} />
      case 'doughnut':
        return <Doughnut {...commonProps} ref={chartRef} />
      case 'radar':
        return <Radar {...commonProps} ref={chartRef} />
      case 'polarArea':
        return <PolarArea {...commonProps} ref={chartRef} />
      case 'scatter':
        return <Scatter {...commonProps} ref={chartRef} />
      case 'bubble':
        return <Bubble {...commonProps} ref={chartRef} />
      default:
        return <Bar {...commonProps} ref={chartRef} />
    }
  }

  return (
    <>
      {/* Maximized Chart View */}
      <AnimatePresence>
        {isMaximized && selectedColumns.length > 0 && labelColumns.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl"
          >
            <div className="h-full flex flex-col p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-foreground flex items-center gap-3">
                  <Sparkles className="h-8 w-8 text-primary" />
                  {customization.title || 'Chart Preview'}
                </h2>
                <Button
                  onClick={() => setIsMaximized(false)}
                  size="lg"
                  variant="outline"
                  className="bg-white/5 border-white/20 hover:bg-white/10"
                >
                  <Minimize className="h-5 w-5 mr-2" />
                  Exit Fullscreen
                </Button>
              </div>
              <div className="flex-1 flex items-start justify-center pt-8">
                <div className="w-full max-w-6xl aspect-video border border-primary/20 rounded-2xl bg-gradient-to-br from-primary/5 to-orange-500/5 p-3 sm:p-6">
                  <div className="h-full w-full">
                    {renderChart()}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative min-h-screen">
        {/* Floating background elements */}
        <motion.div
          className="absolute top-16 left-16 w-28 h-28 rounded-full bg-primary/10 blur-3xl"
          animate={{ x: [0, 20, 0], y: [0, -25, 0] }}
          transition={{ duration: 9, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-20 h-20 rounded-full bg-orange-500/10 blur-2xl"
          animate={{ x: [0, -15, 0], y: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 3 }}
        />
      
      <div className="container mx-auto px-4 py-16">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold bg-gradient-to-r from-primary via-primary to-orange-400 bg-clip-text text-transparent mb-4">
            Chart Visualization
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transform your data into stunning visual stories with our advanced charting engine
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 xl:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {/* Chart Configuration Panel */}
          <div className="xl:col-span-1 order-2 xl:order-1 space-y-6">
            <GlassCard className="p-6 h-full">
              <div className="flex items-center space-x-3 mb-8">
                <motion.div 
                  className="w-10 h-10 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Settings className="h-5 w-5 text-primary" />
                </motion.div>
                <h3 className="text-xl font-bold text-foreground">Chart Settings</h3>
              </div>

              <div className="space-y-8">
                {/* Chart Templates */}
                <div>
                  <button
                    onClick={() => setShowTemplates(!showTemplates)}
                    className="w-full flex items-center justify-between p-3 rounded-lg border border-white/20 hover:border-primary/30 hover:bg-white/5 transition-all duration-200 mb-4"
                  >
                    <span className="text-sm font-bold text-foreground">Quick Templates</span>
                    {showTemplates ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                  <AnimatePresence>
                    {showTemplates && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-2 mb-6">
                          {chartTemplates.map((template, index) => (
                            <motion.button
                              key={template.id}
                              onClick={() => applyTemplate(template)}
                              className="w-full flex items-center justify-between p-3 rounded-lg border border-white/20 hover:border-primary/30 hover:bg-white/5 transition-all duration-200"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              whileHover={{ scale: 1.02 }}
                            >
                              <span className="text-sm font-medium">{template.name}</span>
                              <Zap className="h-4 w-4 text-primary" />
                            </motion.button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div>
                  <label className="block text-sm font-bold text-foreground mb-4">
                    Chart Type
                  </label>
                  <div className="space-y-3">
                    {/* Basic Charts */}
                    <div>
                      <button
                        onClick={() => setShowBasic(!showBasic)}
                        className="w-full flex items-center justify-between p-2 rounded-lg border border-white/20 hover:border-primary/30 hover:bg-white/5 transition-all duration-200 mb-2"
                      >
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Basic</span>
                        {showBasic ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                      </button>
                      <AnimatePresence>
                        {showBasic && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden space-y-2 mb-4"
                          >
                            {chartTypes.filter(type => type.category === 'basic').map(({ id, label, icon: Icon }, index) => (
                              <motion.button
                                key={id}
                                onClick={() => setChartType(id)}
                                className={`w-full flex items-center space-x-3 p-3 rounded-lg border transition-all duration-200 ${
                                  chartType === id
                                    ? 'border-primary/50 bg-primary/10 text-foreground shadow-lg'
                                    : 'border-white/20 hover:border-primary/30 hover:bg-white/5'
                                }`}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                              >
                                <Icon className="h-4 w-4" />
                                <span className="text-sm font-medium">{label}</span>
                              </motion.button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Circular Charts */}
                    <div>
                      <button
                        onClick={() => setShowCircular(!showCircular)}
                        className="w-full flex items-center justify-between p-2 rounded-lg border border-white/20 hover:border-primary/30 hover:bg-white/5 transition-all duration-200 mb-2"
                      >
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Circular</span>
                        {showCircular ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                      </button>
                      <AnimatePresence>
                        {showCircular && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden space-y-2 mb-4"
                          >
                            {chartTypes.filter(type => type.category === 'circular').map(({ id, label, icon: Icon }, index) => (
                              <motion.button
                                key={id}
                                onClick={() => setChartType(id)}
                                className={`w-full flex items-center space-x-3 p-3 rounded-lg border transition-all duration-200 ${
                                  chartType === id
                                    ? 'border-primary/50 bg-primary/10 text-foreground shadow-lg'
                                    : 'border-white/20 hover:border-primary/30 hover:bg-white/5'
                                }`}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                              >
                                <Icon className="h-4 w-4" />
                                <span className="text-sm font-medium">{label}</span>
                              </motion.button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Advanced Charts */}
                    <div>
                      <button
                        onClick={() => setShowAdvanced(!showAdvanced)}
                        className="w-full flex items-center justify-between p-2 rounded-lg border border-white/20 hover:border-primary/30 hover:bg-white/5 transition-all duration-200 mb-2"
                      >
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Advanced</span>
                        {showAdvanced ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                      </button>
                      <AnimatePresence>
                        {showAdvanced && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden space-y-2"
                          >
                            {chartTypes.filter(type => type.category === 'advanced').map(({ id, label, icon: Icon }, index) => (
                              <motion.button
                                key={id}
                                onClick={() => setChartType(id)}
                                className={`w-full flex items-center space-x-3 p-3 rounded-lg border transition-all duration-200 ${
                                  chartType === id
                                    ? 'border-primary/50 bg-primary/10 text-foreground shadow-lg'
                                    : 'border-white/20 hover:border-primary/30 hover:bg-white/5'
                                }`}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                              >
                                <Icon className="h-4 w-4" />
                                <span className="text-sm font-medium">{label}</span>
                              </motion.button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                <div>
                  <button
                    onClick={() => setShowColumns(!showColumns)}
                    className="w-full flex items-center justify-between p-3 rounded-lg border border-white/20 hover:border-primary/30 hover:bg-white/5 transition-all duration-200 mb-4"
                  >
                    <span className="text-sm font-bold text-foreground">Data Columns</span>
                    {showColumns ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                  <AnimatePresence>
                    {showColumns && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden space-y-6"
                      >
                        <div>
                          <label className="block text-sm font-bold text-foreground mb-4">
                            Label Columns (X-axis)
                          </label>
                          <div className="space-y-3 max-h-32 overflow-y-auto">
                            {textColumns.map((column, index) => (
                              <motion.label 
                                key={column} 
                                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ x: 4 }}
                              >
                                <input
                                  type="checkbox"
                                  checked={labelColumns.includes(column)}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setLabelColumns([...labelColumns, column])
                                    } else {
                                      setLabelColumns(labelColumns.filter(col => col !== column))
                                    }
                                  }}
                                  className="rounded border-primary/30 text-primary focus:ring-primary/50 bg-card/50"
                                />
                                <span className="text-foreground text-sm">{column}</span>
                              </motion.label>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-bold text-foreground mb-4">
                            Value Columns (Y-axis)
                          </label>
                          <div className="space-y-3 max-h-32 overflow-y-auto">
                            {numericColumns.map((column, index) => (
                              <motion.label 
                                key={column} 
                                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ x: 4 }}
                              >
                                <input
                                  type="checkbox"
                                  checked={selectedColumns.includes(column)}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setSelectedColumns([...selectedColumns, column])
                                    } else {
                                      setSelectedColumns(selectedColumns.filter(col => col !== column))
                                    }
                                  }}
                                  className="rounded border-primary/30 text-primary focus:ring-primary/50 bg-card/50"
                                />
                                <span className="text-foreground text-sm">{column}</span>
                              </motion.label>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </GlassCard>

          </div>

          {/* Chart Display Area */}
          <div className="xl:col-span-2 order-1 xl:order-2">
            <GlassCard className="p-6 h-full">
              <div className="flex items-center justify-between mb-8">
                <motion.h3 
                  className="text-xl font-bold text-foreground flex items-center gap-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <Sparkles className="h-5 w-5 text-primary" />
                  Live Preview
                </motion.h3>
                
                <div className="flex items-center gap-3">
                  {selectedColumns.length > 0 && labelColumns.length > 0 && (
                    <>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1 }}
                      >
                        <Button
                          onClick={() => setIsMaximized(!isMaximized)}
                          size="sm"
                          variant="outline"
                          className="bg-white/5 border-white/20 hover:bg-white/10"
                        >
                          {isMaximized ? <Minimize className="h-4 w-4 mr-2" /> : <Maximize className="h-4 w-4 mr-2" />}
                          {isMaximized ? 'Minimize' : 'Maximize'}
                        </Button>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1 }}
                      >
                        <Button
                          onClick={() => {
                            console.log('Save & Export clicked', onNavigate)
                            if (onNavigate) {
                              onNavigate('export')
                            }
                          }}
                          size="sm"
                          className="bg-gradient-to-r from-primary to-orange-500 hover:from-primary/90 hover:to-orange-500/90"
                        >
                          <Save className="h-4 w-4 mr-2" />
                          Export
                        </Button>
                      </motion.div>
                    </>
                  )}
                </div>
              </div>
              
              <AnimatePresence mode="wait">
                {selectedColumns.length === 0 || labelColumns.length === 0 ? (
                  <motion.div 
                    key="empty"
                    className="flex items-center justify-center h-64 md:h-80 lg:h-96 border-2 border-dashed border-primary/20 rounded-2xl bg-gradient-to-br from-primary/5 to-orange-500/5"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-center">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.2, type: "spring" }}
                      >
                        <BarChart className="mx-auto h-16 w-16 text-primary mb-6" />
                      </motion.div>
                      <h3 className="text-xl font-bold text-foreground mb-3">
                        Select columns to create a chart
                      </h3>
                      <p className="text-muted-foreground text-lg">
                        Select one or more label columns (X-axis) and value columns (Y-axis) to generate your visualization
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="chart"
                    className="h-64 md:h-80 lg:h-96 border border-primary/20 rounded-2xl bg-gradient-to-br from-primary/5 to-orange-500/5 p-4 relative overflow-hidden"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Chart Stats Overlay */}
                    <motion.div 
                      className="absolute top-4 right-4 z-10 bg-black/20 backdrop-blur-sm rounded-lg p-3 text-xs text-white/80"
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <div>Data Points: {processedData?.length || 0}</div>
                      <div>Columns: {selectedColumns.length}</div>
                      {dataFilter && <div>Filtered: Yes</div>}
                      {aggregationType !== 'none' && <div>Aggregated: {aggregationType}</div>}
                    </motion.div>
                    
                    <div className="h-full w-full">
                      {renderChart()}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Data Processing Panel - Inside Live Preview */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex items-center space-x-3 mb-6">
                  <motion.div 
                    className="w-8 h-8 bg-gradient-to-br from-blue-500/20 to-blue-500/10 rounded-lg flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Filter className="h-4 w-4 text-blue-500" />
                  </motion.div>
                  <h4 className="text-lg font-bold text-foreground">Data Processing</h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Data Filter */}
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-3">
                      Filter Data
                    </label>
                    <input
                      type="text"
                      value={dataFilter}
                      onChange={(e) => setDataFilter(e.target.value)}
                      placeholder="Search in data..."
                      className="w-full p-3 rounded-lg bg-card/50 border border-white/20 text-foreground placeholder-muted-foreground focus:border-primary/50 focus:outline-none"
                    />
                  </div>

                  {/* Aggregation */}
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-3">
                      Aggregation
                    </label>
                    <select
                      value={aggregationType}
                      onChange={(e) => setAggregationType(e.target.value)}
                      className="w-full p-3 rounded-lg bg-card/50 border border-white/20 text-foreground focus:border-primary/50 focus:outline-none"
                    >
                      <option value="none">No Aggregation</option>
                      <option value="sum">Sum</option>
                      <option value="avg">Average</option>
                      <option value="max">Maximum</option>
                    </select>
                  </div>

                  {/* Animation Controls */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-bold text-foreground">
                        Animations
                      </label>
                      <input
                        type="checkbox"
                        checked={animationEnabled}
                        onChange={(e) => setAnimationEnabled(e.target.checked)}
                        className="rounded border-primary/30 text-primary focus:ring-primary/50 bg-card/50"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-bold text-foreground flex items-center gap-2">
                          {isRealTime ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                          Real-time Updates
                        </label>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setIsRealTime(!isRealTime)}
                          className={isRealTime ? 'bg-primary/20 border-primary/50' : ''}
                        >
                          {isRealTime ? 'Stop' : 'Start'}
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground/70 italic">
                        Note: Simulates data variations for demo purposes
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Customization Panel */}
          <div className="xl:col-span-1 order-3 space-y-6">
            <GlassCard className="p-6 h-full">
              <div className="flex items-center space-x-3 mb-8">
                <motion.div 
                  className="w-10 h-10 bg-gradient-to-br from-orange-500/20 to-orange-500/10 rounded-xl flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Palette className="h-5 w-5 text-orange-500" />
                </motion.div>
                <h3 className="text-xl font-bold text-foreground">Chart Styling</h3>
              </div>

              <div className="space-y-6">
                {/* Title Settings */}
                <div>
                  <label className="block text-sm font-bold text-foreground mb-3">
                    Chart Title
                  </label>
                  <input
                    type="text"
                    value={customization.title}
                    onChange={(e) => setCustomization({...customization, title: e.target.value})}
                    placeholder="Enter chart title"
                    className="w-full p-3 rounded-lg bg-card/50 border border-white/20 text-foreground placeholder-muted-foreground focus:border-primary/50 focus:outline-none"
                  />
                </div>

                {/* Typography Section */}
                <div>
                  <button
                    onClick={() => setShowTypography(!showTypography)}
                    className="w-full flex items-center justify-between p-3 rounded-lg border border-white/20 hover:border-primary/30 hover:bg-white/5 transition-all duration-200 mb-4"
                  >
                    <div className="flex items-center gap-2">
                      <Type className="h-4 w-4 text-primary" />
                      <span className="text-sm font-bold text-foreground">Typography</span>
                    </div>
                    {showTypography ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                  <AnimatePresence>
                    {showTypography && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden space-y-4 mb-6"
                      >
                        <div className="p-4 rounded-xl bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20">
                          <label className="block text-xs font-semibold text-foreground/80 mb-3 uppercase tracking-wide">
                            Title Style
                          </label>
                          <div className="space-y-3">
                            <div className="relative">
                              <select
                                value={customization.titleFont}
                                onChange={(e) => setCustomization({...customization, titleFont: e.target.value})}
                                className="w-full p-3 text-sm rounded-lg bg-card/80 backdrop-blur-sm border border-white/20 text-foreground focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all appearance-none cursor-pointer hover:bg-card/90"
                              >
                                <option value="Arial" className="bg-card text-foreground">Arial - Classic Sans</option>
                                <option value="Georgia" className="bg-card text-foreground">Georgia - Elegant Serif</option>
                                <option value="'Times New Roman'" className="bg-card text-foreground">Times - Traditional Serif</option>
                                <option value="'Courier New'" className="bg-card text-foreground">Courier - Monospace</option>
                                <option value="Verdana" className="bg-card text-foreground">Verdana - Web Safe</option>
                                <option value="Tahoma" className="bg-card text-foreground">Tahoma - Compact Sans</option>
                              </select>
                              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                <Type className="h-4 w-4 text-muted-foreground" />
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-xs text-foreground/70 font-medium">Color:</span>
                              <div className="relative group">
                                <input
                                  type="color"
                                  value={customization.titleColor}
                                  onChange={(e) => setCustomization({...customization, titleColor: e.target.value})}
                                  className="w-16 h-8 rounded-lg border-2 border-white/30 cursor-pointer bg-transparent group-hover:border-primary/50 transition-colors"
                                />
                                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 rounded-xl bg-gradient-to-r from-orange-500/5 to-orange-500/10 border border-orange-500/20">
                          <label className="block text-xs font-semibold text-foreground/80 mb-3 uppercase tracking-wide">
                            Labels Style
                          </label>
                          <div className="space-y-3">
                            <div className="relative">
                              <select
                                value={customization.labelFont}
                                onChange={(e) => setCustomization({...customization, labelFont: e.target.value})}
                                className="w-full p-3 text-sm rounded-lg bg-card/80 backdrop-blur-sm border border-white/20 text-foreground focus:border-orange-500/60 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all appearance-none cursor-pointer hover:bg-card/90"
                              >
                                <option value="Arial" className="bg-card text-foreground">Arial - Classic Sans</option>
                                <option value="Georgia" className="bg-card text-foreground">Georgia - Elegant Serif</option>
                                <option value="'Times New Roman'" className="bg-card text-foreground">Times - Traditional Serif</option>
                                <option value="'Courier New'" className="bg-card text-foreground">Courier - Monospace</option>
                                <option value="Verdana" className="bg-card text-foreground">Verdana - Web Safe</option>
                                <option value="Tahoma" className="bg-card text-foreground">Tahoma - Compact Sans</option>
                              </select>
                              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                <Type className="h-4 w-4 text-muted-foreground" />
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-xs text-foreground/70 font-medium">Color:</span>
                              <div className="relative group">
                                <input
                                  type="color"
                                  value={customization.labelColor}
                                  onChange={(e) => setCustomization({...customization, labelColor: e.target.value})}
                                  className="w-16 h-8 rounded-lg border-2 border-white/30 cursor-pointer bg-transparent group-hover:border-orange-500/50 transition-colors"
                                />
                                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-sm font-bold text-foreground mb-3">
                              Title Size
                            </label>
                            <input
                              type="range"
                              min="12"
                              max="32"
                              value={customization.titleSize}
                              onChange={(e) => setCustomization({...customization, titleSize: parseInt(e.target.value)})}
                              className="w-full"
                            />
                            <span className="text-xs text-muted-foreground">{customization.titleSize}px</span>
                          </div>
                          <div>
                            <label className="block text-sm font-bold text-foreground mb-3">
                              Label Size
                            </label>
                            <input
                              type="range"
                              min="8"
                              max="20"
                              value={customization.labelSize}
                              onChange={(e) => setCustomization({...customization, labelSize: parseInt(e.target.value)})}
                              className="w-full"
                            />
                            <span className="text-xs text-muted-foreground">{customization.labelSize}px</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Chart Colors */}
                <div>
                  <button
                    onClick={() => setShowColors(!showColors)}
                    className="w-full flex items-center justify-between p-3 rounded-lg border border-white/20 hover:border-primary/30 hover:bg-white/5 transition-all duration-200 mb-4"
                  >
                    <div className="flex items-center gap-2">
                      <Palette className="h-4 w-4 text-purple-400" />
                      <span className="text-sm font-bold text-foreground">Chart Colors</span>
                    </div>
                    {showColors ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                  <AnimatePresence>
                    {showColors && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden mb-6"
                      >
                        <div className="p-4 rounded-xl bg-gradient-to-r from-purple-500/5 to-pink-500/10 border border-purple-500/20 overflow-hidden">
                          <label className="block text-xs font-semibold text-foreground/80 mb-3 uppercase tracking-wide">
                            Color Palette
                          </label>
                          <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                            {customization.colors.map((color, index) => (
                              <motion.div 
                                key={index} 
                                className="relative"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <input
                                  type="color"
                                  value={color}
                                  onChange={(e) => {
                                    const newColors = [...customization.colors]
                                    newColors[index] = e.target.value
                                    setCustomization({...customization, colors: newColors})
                                  }}
                                  className="w-full h-9 rounded-md border border-white/30 cursor-pointer"
                                />
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Animation Settings */}
                <div>
                  <button
                    onClick={() => setShowAnimation(!showAnimation)}
                    className="w-full flex items-center justify-between p-3 rounded-lg border border-white/20 hover:border-primary/30 hover:bg-white/5 transition-all duration-200 mb-4"
                  >
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-yellow-400" />
                      <span className="text-sm font-bold text-foreground">Animation</span>
                    </div>
                    {showAnimation ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                  <AnimatePresence>
                    {showAnimation && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden space-y-3 mb-6"
                      >
                        <div>
                          <label className="block text-xs font-semibold text-foreground/80 mb-2 uppercase tracking-wide">
                            Duration (ms)
                          </label>
                          <input
                            type="range"
                            min="200"
                            max="3000"
                            step="100"
                            value={customization.animation.duration}
                            onChange={(e) => setCustomization({
                              ...customization, 
                              animation: { ...customization.animation, duration: parseInt(e.target.value) }
                            })}
                            className="w-full"
                          />
                          <span className="text-xs text-muted-foreground">{customization.animation.duration}ms</span>
                        </div>
                        
                        <div>
                          <label className="block text-xs font-semibold text-foreground/80 mb-2 uppercase tracking-wide">
                            Easing Function
                          </label>
                          <div className="relative">
                            <select
                              value={customization.animation.easing}
                              onChange={(e) => setCustomization({
                                ...customization,
                                animation: { ...customization.animation, easing: e.target.value }
                              })}
                              className="w-full p-3 text-sm rounded-lg bg-card/80 backdrop-blur-sm border border-white/20 text-foreground focus:border-yellow-400/60 focus:outline-none focus:ring-2 focus:ring-yellow-400/20 transition-all appearance-none cursor-pointer hover:bg-card/90"
                            >
                              <option value="linear" className="bg-card text-foreground">Linear - Constant Speed</option>
                              <option value="easeInQuad" className="bg-card text-foreground">Ease In Quad - Slow Start</option>
                              <option value="easeOutQuad" className="bg-card text-foreground">Ease Out Quad - Slow End</option>
                              <option value="easeInOutQuart" className="bg-card text-foreground">Ease In Out Quart - Smooth</option>
                              <option value="easeInBounce" className="bg-card text-foreground">Ease In Bounce - Bouncy Start</option>
                              <option value="easeOutBounce" className="bg-card text-foreground">Ease Out Bounce - Bouncy End</option>
                            </select>
                            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                              <Zap className="h-4 w-4 text-muted-foreground" />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Grid Toggle */}
                <div className="flex items-center justify-between">
                  <label className="text-sm font-bold text-foreground">
                    Show Grid
                  </label>
                  <input
                    type="checkbox"
                    checked={customization.showGrid}
                    onChange={(e) => setCustomization({...customization, showGrid: e.target.checked})}
                    className="rounded border-primary/30 text-primary focus:ring-primary/50 bg-card/50"
                  />
                </div>

                {/* Preset Themes */}
                <div>
                  <button
                    onClick={() => setShowThemes(!showThemes)}
                    className="w-full flex items-center justify-between p-3 rounded-lg border border-white/20 hover:border-primary/30 hover:bg-white/5 transition-all duration-200 mb-4"
                  >
                    <span className="text-sm font-bold text-foreground">Quick Themes</span>
                    {showThemes ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                  <AnimatePresence>
                    {showThemes && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden space-y-2"
                      >
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full justify-start"
                            onClick={() => setCustomization({...customization, colors: ['#10b981', '#fb923c', '#8b5cf6', '#ef4444', '#3b82f6']})}
                          >
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-emerald-500" />
                              Default
                            </div>
                          </Button>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full justify-start"
                            onClick={() => setCustomization({...customization, colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57']})}
                          >
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-red-400" />
                              Vibrant
                            </div>
                          </Button>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full justify-start"
                            onClick={() => setCustomization({...customization, colors: ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe']})}
                          >
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                              Gradient
                            </div>
                          </Button>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full justify-start"
                            onClick={() => setCustomization({...customization, colors: ['#1f2937', '#374151', '#6b7280', '#9ca3af', '#d1d5db']})}
                          >
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-gray-600" />
                              Monochrome
                            </div>
                          </Button>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </GlassCard>


          </div>
        </motion.div>


        </div>
      </div>
    </>
  )
}

export default ChartView