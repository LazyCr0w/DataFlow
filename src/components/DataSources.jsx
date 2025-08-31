import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from './ui/glass-card'
import { Button } from './ui/button'
import { Cloud, Loader2, AlertCircle } from 'lucide-react'

const DataSources = ({ onDataLoad, onViewChange, toast }) => {
  const [loading, setLoading] = useState(false)
  const [apiUrl, setApiUrl] = useState('')
  const [headers, setHeaders] = useState('')


  const handleConnect = async () => {
    if (!apiUrl.trim()) {
      toast.error('Please enter an API URL')
      return
    }

    setLoading(true)
    
    try {
      const requestHeaders = {}
      if (headers.trim()) {
        headers.split('\n').forEach(line => {
          const [key, value] = line.split(':').map(s => s.trim())
          if (key && value) requestHeaders[key] = value
        })
      }

      const response = await fetch(apiUrl, {
        method: 'GET',
        headers: requestHeaders
      })
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }
      
      const data = await response.json()
      
      // Convert to array if it's an object
      const arrayData = Array.isArray(data) ? data : [data]
      
      if (arrayData.length === 0) {
        throw new Error('No data received from API')
      }
      
      onDataLoad(arrayData)
      toast.success('API data loaded successfully!')
      
      // Navigate to data table after successful load
      if (onViewChange) {
        setTimeout(() => {
          onViewChange('table')
        }, 500)
      }
    } catch (error) {
      toast.error(error.message || 'Failed to connect to API', 'Connection Failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-foreground mb-2">Connect Your API</h3>
        <p className="text-muted-foreground">Connect to any public API that returns JSON data</p>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
          <p className="text-sm text-yellow-400 font-medium">
            ⚠️ Experimental Feature: Not all APIs may produce optimal results for visualization
          </p>
        </div>
      </div>

      <GlassCard className="p-6 max-w-2xl mx-auto">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-foreground mb-3">
              API URL *
            </label>
            <input
              type="url"
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
              placeholder="https://api.example.com/data"
              className="w-full p-3 rounded-lg bg-card/50 border border-white/20 text-foreground placeholder-muted-foreground focus:border-primary/50 focus:outline-none"
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-foreground mb-3">
              Headers (Optional)
            </label>
            <textarea
              value={headers}
              onChange={(e) => setHeaders(e.target.value)}
              placeholder="Authorization: Bearer your-token\nContent-Type: application/json"
              rows={3}
              className="w-full p-3 rounded-lg bg-card/50 border border-white/20 text-foreground placeholder-muted-foreground focus:border-primary/50 focus:outline-none resize-none"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Enter one header per line in format: Key: Value
            </p>
            <p className="text-xs text-yellow-400/80 mt-1">
              Note: Complex nested data may display as JSON strings
            </p>
          </div>
          

          
          <Button
            onClick={handleConnect}
            disabled={loading}
            className="w-full bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Connecting...
              </>
            ) : (
              <>
                <Cloud className="h-4 w-4 mr-2" />
                Connect to API
              </>
            )}
          </Button>
        </div>
      </GlassCard>
    </div>
  )
}

export default DataSources