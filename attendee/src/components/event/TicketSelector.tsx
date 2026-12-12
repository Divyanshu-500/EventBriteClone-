import React, { useState } from 'react'
import { TicketType, Event } from '../../types'
import TicketBookingModal from './TicketBookingModal'

interface TicketSelectorProps {
  event: Event
}

const TicketSelector: React.FC<TicketSelectorProps> = ({ event }) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const tickets = event.tickets || []
  const hasTickets = tickets.length > 0
  const isFree = tickets.every(t => t.price === 0)

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm p-6 space-y-4">
        <div className="space-y-1">
          <p className="text-sm font-bold text-gray-900">{isFree ? 'Free' : 'Tickets available'}</p>
          <p className="text-xs text-gray-500">On sale now</p>
        </div>
        
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full bg-[#d1410c] text-white font-black py-4 rounded-xl hover:bg-[#b83509] transition-all transform active:scale-[0.98] shadow-lg shadow-orange-100 text-base"
        >
          {isFree ? 'Reserve a spot' : 'Get tickets'}
        </button>

        <p className="text-[10px] text-gray-400 text-center px-4">
          Mobile e-tickets available for this event. No hidden fees.
        </p>
      </div>

      <TicketBookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        event={event} 
      />
    </>
  )
}

export default TicketSelector
