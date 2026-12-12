import { ReactNode } from 'react'
import React from 'react'

export interface Column<T = Record<string, unknown>> {
  key: string
  label: string
  render?: (value: unknown, row: T) => ReactNode
}

interface DataTableProps<T = Record<string, unknown>> {
  columns: Column<T>[]
  data: T[]
  emptyMessage?: string
}

export default function DataTable<T extends Record<string, unknown>>({ columns, data, emptyMessage = 'No data found' }: DataTableProps<T>) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'inherit' }}>
        <thead>
          <tr>
            {columns.map((col, i) => (
              <th key={col.key} style={{
                fontSize: '10.5px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.09em',
                color: '#9CA3AF',
                padding: '10px 16px',
                textAlign: 'left',
                whiteSpace: 'nowrap',
                background: '#FAFBFC',
                borderBottom: '1px solid #F0F2F5',
                // First and last get rounded corners on the header
                borderRadius: i === 0 ? '0' : '0',
              }}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} style={{ padding: '60px 16px' }}>
                <div style={{
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', gap: '12px',
                }}>
                  <div style={{
                    width: '48px', height: '48px',
                    borderRadius: '14px',
                    background: 'linear-gradient(135deg, #F3F4F6, #E5E7EB)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '22px',
                  }}>
                    🔍
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: '13.5px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                      Nothing here yet
                    </p>
                    <p style={{ fontSize: '12px', color: '#9CA3AF' }}>{emptyMessage}</p>
                  </div>
                </div>
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr key={i} style={{}}>
                {columns.map((col, ci) => (
                  <td key={col.key} style={{
                    padding: '13px 16px',
                    fontSize: '13px',
                    color: ci === 0 ? '#0A0D14' : '#4B5563',
                    fontWeight: ci === 0 ? 600 : 400,
                    borderBottom: i < data.length - 1 ? '1px solid #F4F5F7' : 'none',
                    whiteSpace: 'nowrap',
                  }}>
                    {col.render ? col.render(row[col.key], row) : (row[col.key] as React.ReactNode)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
