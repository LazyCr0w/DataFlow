import { useState, useMemo, useEffect, useRef } from 'react'
import { Search, Filter, ArrowUpDown, Table, BarChart3, Download, Edit3, Save, X, TrendingUp, AlertTriangle, Calculator, Activity, Target, Shield, Copy, Zap, BarChart2, Percent } from 'lucide-react'
import { motion } from 'framer-motion'
import { GlassCard } from './ui/glass-card'
import { Button } from './ui/button'
import { Input } from './ui/input'

const DataTable = ({ data, onNavigate, onDataUpdate, onAnalysisUpdate }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortColumn, setSortColumn] = useState(null)
  const [sortDirection, setSortDirection] = useState('asc')
  const [editingCell, setEditingCell] = useState(null)
  const [editValue, setEditValue] = useState('')
  const [localData, setLocalData] = useState(data || [])
  const [showStats, setShowStats] = useState(false)
  const [selectedColumn, setSelectedColumn] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({})



  if (!localData || localData.length === 0) {
    return (
      <div className="relative min-h-screen">
        <motion.div
          className="absolute top-20 right-10 w-32 h-32 rounded-full bg-primary/10 blur-3xl"
          animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <div className="container mx-auto px-2 sm:px-4 py-8 sm:py-16">
          <motion.div 
            className="flex items-center justify-center min-h-[60vh]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard className="p-16 text-center max-w-md">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
              >
                <Table className="mx-auto h-16 w-16 text-primary mb-6" />
              </motion.div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                No Data Available
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Upload a CSV or Excel file to start exploring your data with our powerful table interface
              </p>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    )
  }

  const columns = useMemo(() => {
    return localData.length > 0 ? Object.keys(localData[0]) : []
  }, [localData])
  
  const getMedian = (arr) => {
    const sorted = [...arr].sort((a, b) => a - b)
    const mid = Math.floor(sorted.length / 2)
    return sorted.length % 2 !== 0 ? sorted[mid] : ((sorted[mid - 1] + sorted[mid]) / 2).toFixed(2)
  }
  
  const getEnhancedStats = (values) => {
    const numericValues = values.filter(val => !isNaN(val) && val !== '').map(Number)
    if (numericValues.length === 0) {
      // For text data, calculate mode
      const frequency = {}
      values.forEach(val => {
        if (val !== '' && val !== null) {
          frequency[val] = (frequency[val] || 0) + 1
        }
      })
      const mode = Object.keys(frequency).reduce((a, b) => frequency[a] > frequency[b] ? a : b, '')
      const modeCount = frequency[mode] || 0
      return { mode, modeCount, isNumeric: false }
    }
    
    // Standard deviation
    const mean = numericValues.reduce((a, b) => a + b, 0) / numericValues.length
    const variance = numericValues.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / numericValues.length
    const stdDev = Math.sqrt(variance).toFixed(2)
    
    // Percentiles
    const sorted = [...numericValues].sort((a, b) => a - b)
    const getPercentile = (p) => {
      const index = (p / 100) * (sorted.length - 1)
      const lower = Math.floor(index)
      const upper = Math.ceil(index)
      const weight = index % 1
      return (sorted[lower] * (1 - weight) + sorted[upper] * weight).toFixed(2)
    }
    
    const p25 = getPercentile(25)
    const p75 = getPercentile(75)
    const p90 = getPercentile(90)
    
    // Mode for numeric data
    const frequency = {}
    numericValues.forEach(val => {
      frequency[val] = (frequency[val] || 0) + 1
    })
    const mode = Object.keys(frequency).reduce((a, b) => frequency[a] > frequency[b] ? a : b, '')
    const modeCount = frequency[mode] || 0
    
    return {
      stdDev,
      p25,
      p75,
      p90,
      mode: parseFloat(mode).toFixed(2),
      modeCount,
      isNumeric: true
    }
  }
  
  const getTrendAnalysis = (values) => {
    if (values.length < 3) return null
    
    const numericValues = values.filter(val => !isNaN(val)).map(Number)
    if (numericValues.length < 3) return null
    
    // Calculate trend direction
    const firstHalf = numericValues.slice(0, Math.floor(numericValues.length / 2))
    const secondHalf = numericValues.slice(Math.floor(numericValues.length / 2))
    const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length
    const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length
    
    const growthRate = ((secondAvg - firstAvg) / firstAvg * 100).toFixed(1)
    const trend = secondAvg > firstAvg ? 'increasing' : secondAvg < firstAvg ? 'decreasing' : 'stable'
    
    // Calculate moving average (last 3 values)
    const movingAvg = numericValues.length >= 3 
      ? (numericValues.slice(-3).reduce((a, b) => a + b, 0) / 3).toFixed(2)
      : null
    
    // Detect volatility
    const variance = numericValues.reduce((acc, val) => acc + Math.pow(val - (numericValues.reduce((a, b) => a + b, 0) / numericValues.length), 2), 0) / numericValues.length
    const stdDev = Math.sqrt(variance).toFixed(2)
    const volatility = stdDev > (numericValues.reduce((a, b) => a + b, 0) / numericValues.length) * 0.3 ? 'high' : 'low'
    
    return { trend, growthRate, movingAvg, stdDev, volatility }
  }
  
  const getDataValidation = (column, values) => {
    // Detect duplicates
    const duplicates = values.filter((val, index) => values.indexOf(val) !== index && val !== '' && val !== null)
    const duplicateCount = new Set(duplicates).size
    
    // Detect data type inconsistencies
    const numericCount = values.filter(val => !isNaN(val) && val !== '').length
    const textCount = values.filter(val => isNaN(val) && val !== '').length
    const mixedTypes = numericCount > 0 && textCount > 0
    
    // Detect outliers for numeric data
    const numericValues = values.filter(val => !isNaN(val) && val !== '').map(Number)
    let outliers = []
    if (numericValues.length > 4) {
      const sorted = [...numericValues].sort((a, b) => a - b)
      const q1 = sorted[Math.floor(sorted.length * 0.25)]
      const q3 = sorted[Math.floor(sorted.length * 0.75)]
      const iqr = q3 - q1
      const lowerBound = q1 - 1.5 * iqr
      const upperBound = q3 + 1.5 * iqr
      outliers = numericValues.filter(val => val < lowerBound || val > upperBound)
    }
    
    // Calculate data quality score (0-100)
    let qualityScore = 100
    const emptyCount = values.filter(val => val === '' || val === null).length
    const emptyPercentage = (emptyCount / values.length) * 100
    
    qualityScore -= emptyPercentage * 0.5 // Penalize missing data
    qualityScore -= duplicateCount * 2 // Penalize duplicates
    qualityScore -= mixedTypes ? 20 : 0 // Penalize mixed types
    qualityScore -= outliers.length * 1 // Penalize outliers
    
    return {
      duplicateCount,
      mixedTypes,
      outlierCount: outliers.length,
      qualityScore: Math.max(0, Math.round(qualityScore)),
      emptyPercentage: emptyPercentage.toFixed(1)
    }
  }
  
  // Calculate statistics for numeric columns
  const columnStats = useMemo(() => {
    const stats = {}
    columns.forEach(column => {
      const values = localData.map(row => row[column]).filter(val => val !== '' && val !== null)
      const numericValues = values.filter(val => !isNaN(val)).map(Number)
      
      stats[column] = {
        total: values.length,
        empty: localData.length - values.length,
        unique: new Set(values).size,
        isNumeric: numericValues.length > 0,
        min: numericValues.length > 0 ? Math.min(...numericValues) : null,
        max: numericValues.length > 0 ? Math.max(...numericValues) : null,
        avg: numericValues.length > 0 ? (numericValues.reduce((a, b) => a + b, 0) / numericValues.length).toFixed(2) : null,
        median: numericValues.length > 0 ? getMedian(numericValues) : null,
        trendAnalysis: numericValues.length > 0 ? getTrendAnalysis(localData.map(row => row[column])) : null,
        validation: getDataValidation(column, localData.map(row => row[column])),
        enhanced: getEnhancedStats(localData.map(row => row[column]))
      }
    })
    return stats
  }, [localData, columns])
  
  // Update analysis data in parent component
  useEffect(() => {
    if (onAnalysisUpdate && columnStats) {
      onAnalysisUpdate(columnStats)
    }
  }, [columnStats, onAnalysisUpdate])
  
  const filteredData = localData.filter(row => {
    // Text search filter
    const matchesSearch = Object.values(row).some(value =>
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
    
    // Advanced filters
    const matchesFilters = Object.keys(filters).every(column => {
      const filter = filters[column]
      const value = row[column]
      
      if (!filter || !filter.active) return true
      
      if (filter.type === 'range') {
        const numValue = Number(value)
        return numValue >= filter.min && numValue <= filter.max
      }
      
      if (filter.type === 'select') {
        return filter.values.length === 0 || filter.values.includes(value)
      }
      
      return true
    })
    
    return matchesSearch && matchesFilters
  })

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortColumn) return 0
    
    const aVal = a[sortColumn]
    const bVal = b[sortColumn]
    
    if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1
    if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1
    return 0
  })

  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortColumn(column)
      setSortDirection('asc')
    }
  }

  return (
    <div className="relative min-h-screen">
      <motion.div
        className="absolute top-10 left-10 w-24 h-24 rounded-full bg-orange-500/10 blur-2xl"
        animate={{ x: [0, 25, 0], y: [0, -15, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
      />
      
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard className="overflow-hidden">
            <div className="p-4 sm:p-8 border-b border-white/10">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8">
                <motion.h2 
                  className="text-4xl font-bold bg-gradient-to-r from-primary via-primary to-orange-400 bg-clip-text text-transparent"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Data Explorer
                </motion.h2>
                <motion.div 
                  className="flex items-center space-x-4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Search your data..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-12 pr-4 py-3 w-full sm:w-64 bg-card/50 border-primary/20 focus:border-primary/40"
                    />
                  </div>
                  <Button 
                    onClick={() => setShowFilters(!showFilters)}
                    className="bg-gradient-to-r from-primary to-orange-500 hover:from-primary/90 hover:to-orange-500/90"
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    {showFilters ? 'Hide Filters' : 'Advanced Filters'}
                  </Button>
                </motion.div>
              </div>
              
              <motion.div 
                className="flex items-center justify-between text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <span className="font-medium">
                  Displaying {sortedData.length} of {localData.length} records
                </span>
                <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowStats(!showStats)}
                  >
                    <Calculator className="h-4 w-4 mr-2" />
                    {showStats ? 'Hide Stats' : 'Show Stats'}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => onNavigate('charts')}
                  >
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Visualize
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => onNavigate('export')}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* Advanced Filters Panel */}
            {showFilters && (
              <motion.div 
                className="p-6 border-b border-white/10 bg-gradient-to-r from-orange-500/5 to-primary/5"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <Filter className="h-5 w-5 text-orange-500" />
                  <h3 className="text-lg font-bold text-foreground">Advanced Filters</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {columns.map(column => {
                    const values = [...new Set(localData.map(row => row[column]).filter(val => val !== '' && val !== null))]
                    const isNumeric = values.every(val => !isNaN(val))
                    const isDate = values.some(val => !isNaN(Date.parse(val)))
                    
                    return (
                      <div key={column} className="bg-white/5 rounded-lg p-4">
                        <h4 className="font-semibold text-foreground mb-2">{column}</h4>
                        
                        {isNumeric ? (
                          <div className="space-y-3">
                            <label className="text-xs font-semibold text-foreground/80 uppercase tracking-wide">Range Filter</label>
                            <div className="grid grid-cols-2 gap-2">
                              <div className="relative">
                                <input
                                  type="number"
                                  placeholder={`Min (${Math.min(...values.map(Number))})`}
                                  value={filters[column]?.min || ''}
                                  className="w-full p-2.5 text-sm rounded-lg bg-white/10 backdrop-blur-sm border border-white/30 text-foreground placeholder-muted-foreground focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                  onChange={(e) => {
                                    const min = Number(e.target.value) || Math.min(...values.map(Number))
                                    const max = filters[column]?.max || Math.max(...values.map(Number))
                                    setFilters({...filters, [column]: {type: 'range', min, max, active: !!e.target.value}})
                                  }}
                                />
                              </div>
                              <div className="relative">
                                <input
                                  type="number"
                                  placeholder={`Max (${Math.max(...values.map(Number))})`}
                                  value={filters[column]?.max || ''}
                                  className="w-full p-2.5 text-sm rounded-lg bg-white/10 backdrop-blur-sm border border-white/30 text-foreground placeholder-muted-foreground focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                  onChange={(e) => {
                                    const max = Number(e.target.value) || Math.max(...values.map(Number))
                                    const min = filters[column]?.min || Math.min(...values.map(Number))
                                    setFilters({...filters, [column]: {type: 'range', min, max, active: !!e.target.value}})
                                  }}
                                />
                              </div>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Range: {Math.min(...values.map(Number))} - {Math.max(...values.map(Number))}
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-3">
                            <label className="text-xs font-semibold text-foreground/80 uppercase tracking-wide">Select Values ({values.length} unique)</label>
                            <div className="relative">
                              <select
                                multiple
                                size="4"
                                className="w-full p-2 text-sm rounded-lg bg-white/10 backdrop-blur-sm border border-white/30 text-foreground focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                onChange={(e) => {
                                  const selectedValues = Array.from(e.target.selectedOptions, option => option.value)
                                  setFilters({...filters, [column]: {type: 'select', values: selectedValues, active: selectedValues.length > 0}})
                                }}
                              >
                                {values.slice(0, 15).map(value => (
                                  <option key={value} value={value} className="p-1 hover:bg-primary/20">{value}</option>
                                ))}
                              </select>
                              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Hold Ctrl/Cmd to select multiple
                            </div>
                          </div>
                        )}
                        
                        {filters[column]?.active && (
                          <motion.button
                            onClick={() => {
                              const newFilters = {...filters}
                              delete newFilters[column]
                              setFilters(newFilters)
                            }}
                            className="mt-3 px-3 py-1.5 text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-md transition-all duration-200 border border-red-400/30 hover:border-red-400/50"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            Clear Filter
                          </motion.button>
                        )}
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* Statistics Panel */}
            {showStats && (
              <motion.div 
                className="p-6 border-b border-white/10 bg-gradient-to-r from-primary/5 to-orange-500/5"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-bold text-foreground">Data Analysis</h3>
                  <select
                    value={selectedColumn}
                    onChange={(e) => setSelectedColumn(e.target.value)}
                    className="bg-card/50 border border-white/20 rounded px-3 py-1 text-sm text-foreground focus:border-primary/50 focus:outline-none"
                  >
                    <option value="">Select column to analyze</option>
                    {columns.map(col => (
                      <option key={col} value={col}>{col}</option>
                    ))}
                  </select>
                </div>
                
                {selectedColumn && columnStats[selectedColumn] && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white/5 rounded-lg p-4">
                      <div className="text-2xl font-bold text-primary">{columnStats[selectedColumn].total}</div>
                      <div className="text-sm text-muted-foreground">Total Records</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4">
                      <div className="text-2xl font-bold text-orange-500">{columnStats[selectedColumn].unique}</div>
                      <div className="text-sm text-muted-foreground">Unique Values</div>
                    </div>
                    {columnStats[selectedColumn].empty > 0 && (
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-2xl font-bold text-red-400 flex items-center gap-2">
                          <AlertTriangle className="h-5 w-5" />
                          {columnStats[selectedColumn].empty}
                        </div>
                        <div className="text-sm text-muted-foreground">Empty Values</div>
                      </div>
                    )}
                    {columnStats[selectedColumn].isNumeric && (
                      <>
                        <div className="bg-white/5 rounded-lg p-4">
                          <div className="text-2xl font-bold text-green-400">{columnStats[selectedColumn].avg}</div>
                          <div className="text-sm text-muted-foreground">Average</div>
                        </div>
                        <div className="bg-white/5 rounded-lg p-4">
                          <div className="text-2xl font-bold text-blue-400">{columnStats[selectedColumn].min}</div>
                          <div className="text-sm text-muted-foreground">Minimum</div>
                        </div>
                        <div className="bg-white/5 rounded-lg p-4">
                          <div className="text-2xl font-bold text-purple-400">{columnStats[selectedColumn].max}</div>
                          <div className="text-sm text-muted-foreground">Maximum</div>
                        </div>
                        <div className="bg-white/5 rounded-lg p-4">
                          <div className="text-2xl font-bold text-pink-400">{columnStats[selectedColumn].median}</div>
                          <div className="text-sm text-muted-foreground">Median</div>
                        </div>
                      </>
                    )}
                    
                    {/* Enhanced Statistics */}
                    <div className="col-span-full mt-4">
                      <div className="flex items-center gap-2 mb-3">
                        <BarChart2 className="h-4 w-4 text-indigo-400" />
                        <span className="text-sm font-bold text-foreground">Enhanced Statistics</span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {columnStats[selectedColumn].enhanced.isNumeric ? (
                          <>
                            <div className="bg-white/5 rounded-lg p-3">
                              <div className="text-sm font-bold text-indigo-400">{columnStats[selectedColumn].enhanced.stdDev}</div>
                              <div className="text-xs text-muted-foreground">Std Deviation</div>
                            </div>
                            <div className="bg-white/5 rounded-lg p-3">
                              <div className="text-sm font-bold text-cyan-400">{columnStats[selectedColumn].enhanced.p25}</div>
                              <div className="text-xs text-muted-foreground">25th Percentile</div>
                            </div>
                            <div className="bg-white/5 rounded-lg p-3">
                              <div className="text-sm font-bold text-teal-400">{columnStats[selectedColumn].enhanced.p75}</div>
                              <div className="text-xs text-muted-foreground">75th Percentile</div>
                            </div>
                            <div className="bg-white/5 rounded-lg p-3">
                              <div className="text-sm font-bold text-emerald-400">{columnStats[selectedColumn].enhanced.p90}</div>
                              <div className="text-xs text-muted-foreground">90th Percentile</div>
                            </div>
                          </>
                        ) : null}
                        <div className="bg-white/5 rounded-lg p-3">
                          <div className="text-sm font-bold text-violet-400">
                            {columnStats[selectedColumn].enhanced.mode}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Mode ({columnStats[selectedColumn].enhanced.modeCount}x)
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Trend Analysis */}
                    {columnStats[selectedColumn].trendAnalysis && (
                      <div className="col-span-full mt-4">
                        <div className="flex items-center gap-2 mb-3">
                          <Activity className="h-4 w-4 text-cyan-400" />
                          <span className="text-sm font-bold text-foreground">Trend Analysis</span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          <div className="bg-white/5 rounded-lg p-3">
                            <div className="flex items-center gap-2">
                              <TrendingUp className={`h-4 w-4 ${
                                columnStats[selectedColumn].trendAnalysis.trend === 'increasing' ? 'text-green-400' :
                                columnStats[selectedColumn].trendAnalysis.trend === 'decreasing' ? 'text-red-400' : 'text-yellow-400'
                              }`} />
                              <div className="text-sm font-bold capitalize">{columnStats[selectedColumn].trendAnalysis.trend}</div>
                            </div>
                            <div className="text-xs text-muted-foreground">Trend Direction</div>
                          </div>
                          <div className="bg-white/5 rounded-lg p-3">
                            <div className={`text-sm font-bold ${
                              parseFloat(columnStats[selectedColumn].trendAnalysis.growthRate) > 0 ? 'text-green-400' : 'text-red-400'
                            }`}>
                              {columnStats[selectedColumn].trendAnalysis.growthRate}%
                            </div>
                            <div className="text-xs text-muted-foreground">Growth Rate</div>
                          </div>
                          <div className="bg-white/5 rounded-lg p-3">
                            <div className="text-sm font-bold text-blue-400">{columnStats[selectedColumn].trendAnalysis.movingAvg}</div>
                            <div className="text-xs text-muted-foreground">Moving Avg (3)</div>
                          </div>
                          <div className="bg-white/5 rounded-lg p-3">
                            <div className="flex items-center gap-2">
                              <Target className={`h-3 w-3 ${
                                columnStats[selectedColumn].trendAnalysis.volatility === 'high' ? 'text-red-400' : 'text-green-400'
                              }`} />
                              <div className="text-sm font-bold capitalize">{columnStats[selectedColumn].trendAnalysis.volatility}</div>
                            </div>
                            <div className="text-xs text-muted-foreground">Volatility</div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {/* Data Validation */}
                    <div className="col-span-full mt-4">
                      <div className="flex items-center gap-2 mb-3">
                        <Shield className="h-4 w-4 text-purple-400" />
                        <span className="text-sm font-bold text-foreground">Data Quality</span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        <div className="bg-white/5 rounded-lg p-3">
                          <div className={`text-lg font-bold ${
                            columnStats[selectedColumn].validation.qualityScore >= 80 ? 'text-green-400' :
                            columnStats[selectedColumn].validation.qualityScore >= 60 ? 'text-yellow-400' : 'text-red-400'
                          }`}>
                            {columnStats[selectedColumn].validation.qualityScore}%
                          </div>
                          <div className="text-xs text-muted-foreground">Quality Score</div>
                        </div>
                        
                        {columnStats[selectedColumn].validation.duplicateCount > 0 && (
                          <div className="bg-white/5 rounded-lg p-3">
                            <div className="flex items-center gap-2">
                              <Copy className="h-3 w-3 text-orange-400" />
                              <div className="text-sm font-bold text-orange-400">{columnStats[selectedColumn].validation.duplicateCount}</div>
                            </div>
                            <div className="text-xs text-muted-foreground">Duplicates</div>
                          </div>
                        )}
                        
                        {columnStats[selectedColumn].validation.mixedTypes && (
                          <div className="bg-white/5 rounded-lg p-3">
                            <div className="flex items-center gap-2">
                              <AlertTriangle className="h-3 w-3 text-yellow-400" />
                              <div className="text-sm font-bold text-yellow-400">Mixed</div>
                            </div>
                            <div className="text-xs text-muted-foreground">Data Types</div>
                          </div>
                        )}
                        
                        {columnStats[selectedColumn].validation.outlierCount > 0 && (
                          <div className="bg-white/5 rounded-lg p-3">
                            <div className="flex items-center gap-2">
                              <Zap className="h-3 w-3 text-red-400" />
                              <div className="text-sm font-bold text-red-400">{columnStats[selectedColumn].validation.outlierCount}</div>
                            </div>
                            <div className="text-xs text-muted-foreground">Outliers</div>
                          </div>
                        )}
                        
                        {parseFloat(columnStats[selectedColumn].validation.emptyPercentage) > 0 && (
                          <div className="bg-white/5 rounded-lg p-3">
                            <div className="text-sm font-bold text-gray-400">{columnStats[selectedColumn].validation.emptyPercentage}%</div>
                            <div className="text-xs text-muted-foreground">Missing Data</div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            <motion.div 
              className="overflow-x-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <table className="w-full min-w-full">
                <thead className="bg-gradient-to-r from-primary/5 to-orange-500/5">
                  <tr>
                    {columns.map((column, index) => (
                      <motion.th
                        key={column}
                        className="px-3 sm:px-8 py-3 sm:py-4 text-left text-xs sm:text-sm font-bold text-foreground uppercase tracking-wide cursor-pointer hover:bg-primary/10 transition-colors whitespace-nowrap"
                        onClick={() => handleSort(column)}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9 + index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="flex items-center space-x-2">
                          <span>{column}</span>
                          <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </motion.th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {sortedData.map((row, rowIndex) => (
                    <motion.tr 
                      key={rowIndex} 
                      className="hover:bg-white/5 transition-colors"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 + rowIndex * 0.05 }}
                      whileHover={{ x: 4 }}
                    >
                      {columns.map((column) => {
                        const cellKey = `${rowIndex}-${column}`
                        const isEditing = editingCell === cellKey
                        
                        return (
                          <td key={column} className="px-3 sm:px-8 py-3 sm:py-5 text-xs sm:text-sm text-foreground font-medium relative group">
                            {isEditing ? (
                              <div className="flex items-center gap-2">
                                <input
                                  type="text"
                                  value={editValue}
                                  onChange={(e) => setEditValue(e.target.value)}
                                  className="bg-card/50 border border-primary/30 rounded px-2 py-1 text-sm focus:outline-none focus:border-primary/60"
                                  autoFocus
                                />
                                <button
                                  onClick={() => {
                                    const newData = [...localData]
                                    newData[rowIndex][column] = editValue
                                    setLocalData(newData)
                                    onDataUpdate?.(newData)
                                    setEditingCell(null)
                                  }}
                                  className="text-primary hover:text-primary/80"
                                >
                                  <Save className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => setEditingCell(null)}
                                  className="text-muted-foreground hover:text-foreground"
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              </div>
                            ) : (
                              <div className="flex items-center justify-between">
                                <span>
                                  {typeof row[column] === 'object' && row[column] !== null 
                                    ? JSON.stringify(row[column]) 
                                    : String(row[column] || '')
                                  }
                                </span>
                                <button
                                  onClick={() => {
                                    setEditingCell(cellKey)
                                    setEditValue(typeof row[column] === 'object' && row[column] !== null 
                                      ? JSON.stringify(row[column]) 
                                      : String(row[column] || '')
                                    )
                                  }}
                                  className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-primary transition-all ml-2"
                                >
                                  <Edit3 className="h-3 w-3" />
                                </button>
                              </div>
                            )}
                          </td>
                        )
                      })}
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  )
}

export default DataTable