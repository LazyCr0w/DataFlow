export const generateChartData = (data, selectedColumns, chartType, labelColumns, customization = {}) => {
  if (!data || data.length === 0 || selectedColumns.length === 0 || labelColumns.length === 0) {
    return null
  }

  const colors = customization.colors || [
    '#10b981', '#fb923c', '#8b5cf6', '#ef4444', '#3b82f6'
  ]

  const hexToRgba = (hex, alpha) => {
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    return `rgba(${r}, ${g}, ${b}, ${alpha})`
  }

  // For scatter plots, we need x,y coordinate data
  if (chartType === 'scatter') {
    if (selectedColumns.length < 2) {
      return null // Need at least 2 numeric columns for scatter plot
    }
    
    const color = colors[0]
    const datasets = [{
      label: `${selectedColumns[0]} vs ${selectedColumns[1]}`,
      data: data.map(row => ({
        x: Number(row[selectedColumns[0]]) || 0,
        y: Number(row[selectedColumns[1]]) || 0
      })),
      backgroundColor: hexToRgba(color, 0.8),
      borderColor: hexToRgba(color, 1),
      borderWidth: 2,
      pointRadius: 6,
      pointHoverRadius: 8,
    }]
    
    return { datasets }
  }

  // For bubble charts, we need x,y,r coordinate data
  if (chartType === 'bubble') {
    if (selectedColumns.length < 3) {
      return null // Need at least 3 numeric columns for bubble chart
    }
    
    const color = colors[0]
    const datasets = [{
      label: `${selectedColumns[0]} vs ${selectedColumns[1]} (size: ${selectedColumns[2]})`,
      data: data.map(row => ({
        x: Number(row[selectedColumns[0]]) || 0,
        y: Number(row[selectedColumns[1]]) || 0,
        r: Math.max(3, (Number(row[selectedColumns[2]]) || 1) / 10) // Scale radius
      })),
      backgroundColor: hexToRgba(color, 0.6),
      borderColor: hexToRgba(color, 1),
      borderWidth: 2,
    }]
    
    return { datasets }
  }

  const labels = data.map(row => {
    if (labelColumns.length === 1) {
      return row[labelColumns[0]] || `Row ${data.indexOf(row) + 1}`
    } else {
      return labelColumns.map(col => row[col]).filter(val => val).join(' - ') || `Row ${data.indexOf(row) + 1}`
    }
  })
  
  const datasets = selectedColumns.map((column, index) => {
    const color = colors[index % colors.length]
    const backgroundColor = hexToRgba(color, chartType === 'area' ? 0.3 : 0.8)
    const borderColor = hexToRgba(color, 1)

    const dataset = {
      label: column,
      data: data.map(row => {
        const value = row[column]
        return isNaN(value) ? 0 : Number(value)
      }),
      backgroundColor,
      borderColor,
      borderWidth: 2,
    }

    if (chartType === 'line') {
      dataset.tension = 0.4
      dataset.fill = false
      dataset.pointRadius = 4
      dataset.pointHoverRadius = 6
      dataset.pointBackgroundColor = borderColor
      dataset.pointBorderColor = '#ffffff'
      dataset.pointBorderWidth = 2
    } else if (chartType === 'area') {
      dataset.tension = 0.4
      dataset.fill = true
      dataset.pointRadius = 3
      dataset.pointHoverRadius = 5
      dataset.pointBackgroundColor = borderColor
      dataset.pointBorderColor = '#ffffff'
      dataset.pointBorderWidth = 1
    } else if (chartType === 'radar') {
      dataset.fill = true
      dataset.backgroundColor = hexToRgba(color, 0.2)
      dataset.pointRadius = 4
      dataset.pointHoverRadius = 6
      dataset.pointBackgroundColor = borderColor
      dataset.pointBorderColor = '#ffffff'
      dataset.pointBorderWidth = 2
    } else if (chartType === 'bar') {
      dataset.borderRadius = 4
      dataset.borderSkipped = false
    }

    return dataset
  })

  return {
    labels,
    datasets
  }
}

export const getChartOptions = (chartType, customization = {}) => {
  const baseOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: customization.animation || {
      duration: 1000,
      easing: 'easeInOutQuart'
    },
    interaction: customization.interaction || {
      intersect: false,
      mode: 'index'
    },
    plugins: {
      title: {
        display: !!customization.title,
        text: customization.title || '',
        color: customization.titleColor || '#ffffff',
        font: {
          family: customization.titleFont || 'Inter, sans-serif',
          size: customization.titleSize || 18,
          weight: 'bold'
        },
        padding: 20
      },
      legend: {
        position: 'top',
        labels: {
          color: customization.labelColor || 'hsl(var(--foreground))',
          font: {
            family: customization.labelFont || 'Inter, sans-serif',
            size: customization.labelSize || 12,
            weight: '500'
          },
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 20
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        callbacks: {
          title: function(context) {
            return context[0].label
          },
          label: function(context) {
            let label = context.dataset.label || ''
            if (label) {
              label += ': '
            }
            if (context.parsed.y !== null) {
              label += new Intl.NumberFormat().format(context.parsed.y)
            }
            return label
          }
        }
      }
    },
    backgroundColor: customization.backgroundColor || 'rgba(0,0,0,0.1)',
    scales: {
      x: {
        grid: {
          display: customization.showGrid !== false,
          color: customization.gridColor || 'rgba(255, 255, 255, 0.1)',
          lineWidth: 1
        },
        ticks: {
          color: customization.labelColor || 'hsl(var(--muted-foreground))',
          font: {
            family: customization.labelFont || 'Inter, sans-serif',
            size: customization.labelSize || 11
          }
        }
      },
      y: {
        grid: {
          display: customization.showGrid !== false,
          color: customization.gridColor || 'rgba(255, 255, 255, 0.1)',
          lineWidth: 1
        },
        ticks: {
          color: customization.labelColor || 'hsl(var(--muted-foreground))',
          font: {
            family: customization.labelFont || 'Inter, sans-serif',
            size: customization.labelSize || 11
          }
        }
      }
    }
  }

  if (['pie', 'doughnut', 'polarArea'].includes(chartType)) {
    return {
      ...baseOptions,
      scales: undefined,
      plugins: {
        ...baseOptions.plugins,
        legend: {
          ...baseOptions.plugins.legend,
          position: 'right'
        }
      }
    }
  }

  if (chartType === 'bubble') {
    return {
      ...baseOptions,
      plugins: {
        ...baseOptions.plugins,
        tooltip: {
          ...baseOptions.plugins.tooltip,
          callbacks: {
            title: function(context) {
              return context[0].label || 'Data Point'
            },
            label: function(context) {
              const point = context.parsed
              return [
                `X: ${new Intl.NumberFormat().format(point.x)}`,
                `Y: ${new Intl.NumberFormat().format(point.y)}`,
                `Size: ${new Intl.NumberFormat().format(point._custom || point.r)}`
              ]
            }
          }
        }
      }
    }
  }

  if (chartType === 'radar') {
    return {
      ...baseOptions,
      scales: {
        r: {
          grid: {
            display: customization.showGrid !== false,
            color: customization.gridColor || 'rgba(255, 255, 255, 0.1)',
          },
          ticks: {
            color: customization.labelColor || 'hsl(var(--muted-foreground))',
            font: {
              family: customization.labelFont || 'Inter, sans-serif',
              size: customization.labelSize || 10
            },
            backdropColor: 'transparent'
          },
          pointLabels: {
            color: customization.labelColor || 'hsl(var(--foreground))',
            font: {
              family: customization.labelFont || 'Inter, sans-serif',
              size: customization.labelSize || 11,
              weight: '500'
            }
          },
          angleLines: {
            color: customization.gridColor || 'rgba(255, 255, 255, 0.1)'
          }
        }
      }
    }
  }

  // Special handling for area charts
  if (chartType === 'area') {
    return {
      ...baseOptions,
      elements: {
        line: {
          tension: 0.4
        },
        point: {
          radius: 3,
          hoverRadius: 5
        }
      }
    }
  }

  return baseOptions
}