import React from 'react'
import { Clock, User } from 'lucide-react'
import { AgendaItem } from '../../types'

interface AgendaListProps {
  items: AgendaItem[]
}

const AgendaList: React.FC<AgendaListProps> = ({ items }) => {
  return (
    <div className="space-y-0">
      {items.map((item, i) => (
        <div key={item.id} className="flex gap-4 relative">
          {/* Timeline line */}
          {i < items.length - 1 && (
            <div className="absolute left-[19px] top-10 bottom-0 w-0.5 bg-gray-200" />
          )}

          {/* Icon */}
          <div className="w-10 h-10 rounded-full bg-[#d1410c] flex items-center justify-center flex-shrink-0 z-10 mt-0.5">
            <Clock className="w-4 h-4 text-white" />
          </div>

          {/* Content */}
          <div className="flex-1 pb-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <p className="text-xs font-bold text-[#d1410c] uppercase tracking-wide">{item.time}</p>
                <h4 className="text-sm font-bold text-gray-900 mt-0.5">{item.title}</h4>
                {item.speaker && (
                  <p className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                    <User className="w-3 h-3" /> {item.speaker}
                  </p>
                )}
                {item.description && (
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">{item.description}</p>
                )}
              </div>
              {item.duration && (
                <span className="text-xs text-gray-400 flex-shrink-0 bg-gray-100 px-2 py-0.5 rounded font-medium">
                  {item.duration} min
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default AgendaList
