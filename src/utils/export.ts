export const exportToCsv = (filename: string, rows: Record<string, any>[], headers?: string[]) => {
  if (!rows.length) return
  const keys = headers ?? Object.keys(rows[0])
  const csv = [
    keys.join(','),
    ...rows.map((row) => keys.map((key) => JSON.stringify(row[key] ?? '')).join(',')),
  ].join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `${filename}.csv`
  link.click()
  URL.revokeObjectURL(link.href)
}

export const downloadTextFile = (filename: string, content: string) => {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = filename
  link.click()
  URL.revokeObjectURL(link.href)
}
