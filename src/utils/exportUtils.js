import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import 'jspdf-autotable'

export const exportToCSV = (data, filename = 'data-export') => {
  if (!data || data.length === 0) return

  const headers = Object.keys(data[0])
  const csvContent = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header]
        return typeof value === 'string' && value.includes(',') 
          ? `"${value}"` 
          : value
      }).join(',')
    )
  ].join('\n')

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `${filename}.csv`
  link.click()
}

export const exportToExcel = (data, filename = 'data-export') => {
  if (!data || data.length === 0) return

  const worksheet = XLSX.utils.json_to_sheet(data)
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Data')
  XLSX.writeFile(workbook, `${filename}.xlsx`)
}

export const exportToPDF = (data, filename = 'data-export', chartImageData = null, analysisData = null, selectedAnalysis = null) => {
  if (!data || data.length === 0) return

  const doc = new jsPDF()
  const headers = Object.keys(data[0])
  const rows = data.map(row => headers.map(header => row[header]))

  doc.setFontSize(16)
  doc.text('Data Export Report', 20, 20)
  doc.setFontSize(10)
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 30)

  doc.autoTable({
    head: [headers],
    body: rows,
    startY: 40,
    styles: { fontSize: 8 },
    headStyles: { fillColor: [16, 185, 129] }
  })

  // Add analysis on a new page if available
  if (analysisData && selectedAnalysis) {
    doc.addPage()
    doc.setFontSize(14)
    doc.text('Data Analysis Summary', 20, 20)
    
    let yPos = 35
    Object.keys(analysisData).forEach(column => {
      const stats = analysisData[column]
      doc.setFontSize(12)
      doc.text(`${column}:`, 20, yPos)
      yPos += 8
      
      // Basic Statistics
      if (selectedAnalysis.basicStats) {
        doc.setFontSize(10)
        doc.text(`Total: ${stats.total}, Unique: ${stats.unique}, Empty: ${stats.empty}`, 25, yPos)
        yPos += 6
        
        if (stats.isNumeric) {
          doc.text(`Min: ${stats.min}, Max: ${stats.max}, Avg: ${stats.avg}, Median: ${stats.median}`, 25, yPos)
          yPos += 6
        }
      }
      
      // Enhanced Statistics
      if (selectedAnalysis.enhancedStats && stats.enhanced) {
        doc.setFontSize(9)
        if (stats.enhanced.isNumeric) {
          doc.text(`Std Dev: ${stats.enhanced.stdDev}, 25th: ${stats.enhanced.p25}, 75th: ${stats.enhanced.p75}`, 25, yPos)
          yPos += 5
        }
        doc.text(`Mode: ${stats.enhanced.mode} (${stats.enhanced.modeCount}x)`, 25, yPos)
        yPos += 5
      }
      
      // Trend Analysis
      if (selectedAnalysis.trendAnalysis && stats.trendAnalysis) {
        doc.setFontSize(9)
        doc.text(`Trend: ${stats.trendAnalysis.trend}, Growth: ${stats.trendAnalysis.growthRate}%`, 25, yPos)
        yPos += 5
        doc.text(`Moving Avg: ${stats.trendAnalysis.movingAvg}, Volatility: ${stats.trendAnalysis.volatility}`, 25, yPos)
        yPos += 5
      }
      
      // Data Validation
      if (selectedAnalysis.dataValidation && stats.validation) {
        doc.setFontSize(9)
        doc.text(`Quality: ${stats.validation.qualityScore}%, Duplicates: ${stats.validation.duplicateCount}`, 25, yPos)
        yPos += 5
        if (stats.validation.outlierCount > 0) {
          doc.text(`Outliers: ${stats.validation.outlierCount}, Mixed Types: ${stats.validation.mixedTypes ? 'Yes' : 'No'}`, 25, yPos)
          yPos += 5
        }
      }
      
      yPos += 6
      
      if (yPos > 240) {
        doc.addPage()
        yPos = 20
      }
    })
  }
  
  // Add chart on a new page if available
  if (chartImageData) {
    doc.addPage()
    doc.setFontSize(14)
    doc.text('Chart Visualization', 20, 20)
    doc.addImage(chartImageData, 'PNG', 20, 30, 170, 100)
  }

  doc.save(`${filename}.pdf`)
}

export const exportChartAsPNG = (chartRef, filename = 'chart-export') => {
  if (!chartRef?.current) return

  const canvas = chartRef.current.canvas
  const link = document.createElement('a')
  link.download = `${filename}.png`
  link.href = canvas.toDataURL()
  link.click()
}