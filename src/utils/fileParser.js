import Papa from 'papaparse'
import * as XLSX from 'xlsx'

export const parseCSV = (file) => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          reject(new Error('CSV parsing failed: ' + results.errors[0].message))
        } else {
          resolve(results.data)
        }
      },
      error: (error) => {
        reject(new Error('CSV parsing failed: ' + error.message))
      }
    })
  })
}

export const parseExcel = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result)
        const workbook = XLSX.read(data, { type: 'array' })
        const sheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[sheetName]
        const jsonData = XLSX.utils.sheet_to_json(worksheet)
        resolve(jsonData)
      } catch (error) {
        reject(new Error('Excel parsing failed: ' + error.message))
      }
    }
    
    reader.onerror = () => {
      reject(new Error('Failed to read file'))
    }
    
    reader.readAsArrayBuffer(file)
  })
}

export const parseFile = async (file) => {
  const fileExtension = file.name.split('.').pop().toLowerCase()
  
  switch (fileExtension) {
    case 'csv':
      return await parseCSV(file)
    case 'xlsx':
    case 'xls':
      return await parseExcel(file)
    default:
      throw new Error('Unsupported file format. Please upload CSV or Excel files.')
  }
}