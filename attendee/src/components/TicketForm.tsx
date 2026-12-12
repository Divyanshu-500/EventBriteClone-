import type { TicketType } from '../types';
import { Plus, Trash2 } from 'lucide-react';

interface TicketFormProps {
  tickets: Omit<TicketType, 'id'>[];
  onTicketsChange: (tickets: Omit<TicketType, 'id'>[]) => void;
  errors?: Record<string, string>;
}

const defaultTicket: Omit<TicketType, 'id'> = {
  name: '',
  price: 0,
  quantity: 0,
  salesStartDate: '',
  salesEndDate: '',
};

export default function TicketForm({ tickets, onTicketsChange, errors = {} }: TicketFormProps) {
  const addTicket = () => {
    onTicketsChange([...tickets, { ...defaultTicket }]);
  };

  const removeTicket = (index: number) => {
    onTicketsChange(tickets.filter((_, i) => i !== index));
  };

  const updateTicket = (index: number, field: keyof Omit<TicketType, 'id'>, value: string | number) => {
    const next = [...tickets];
    next[index] = { ...next[index], [field]: value };
    onTicketsChange(next);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-800">Ticket Types</h3>
        <button
          type="button"
          onClick={addTicket}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-500 text-white text-sm font-medium hover:bg-primary-600 transition-smooth"
        >
          <Plus size={18} />
          Add More Ticket Types
        </button>
      </div>

      {tickets.length === 0 ? (
        <div className="rounded-xl border-2 border-dashed border-slate-200 p-8 text-center text-slate-500">
          <p className="mb-4">No ticket types yet.</p>
          <button
            type="button"
            onClick={addTicket}
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            Add your first ticket type
          </button>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full table-fixed min-w-[720px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wide w-[28%] min-w-[180px]">Name</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wide w-[14%] min-w-[90px]">Price ($)</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wide w-[14%] min-w-[88px]">Quantity</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wide w-[20%] min-w-[130px]">Sales Start</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wide w-[20%] min-w-[130px]">Sales End</th>
                  <th className="w-12 px-2 min-w-[52px]" aria-label="Actions" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {tickets.map((ticket, index) => (
                  <tr key={index} className="hover:bg-slate-50/50">
                    <td className="py-3 px-4 align-top">
                      <input
                        type="text"
                        value={ticket.name}
                        onChange={(e) => updateTicket(index, 'name', e.target.value)}
                        placeholder="e.g. General Admission, VIP Pass"
                        className="w-full min-w-0 px-3 py-2.5 rounded-lg border border-slate-200 text-sm placeholder:text-slate-400 focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-smooth"
                      />
                    </td>
                    <td className="py-3 px-4 align-top">
                      <input
                        type="number"
                        min={0}
                        step={0.01}
                        value={ticket.price || ''}
                        onChange={(e) => updateTicket(index, 'price', parseFloat(e.target.value) || 0)}
                        placeholder="0.00"
                        className="w-full min-w-0 px-3 py-2.5 rounded-lg border border-slate-200 text-sm placeholder:text-slate-400 focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-smooth"
                      />
                    </td>
                    <td className="py-3 px-4 align-top">
                      <input
                        type="number"
                        min={0}
                        value={ticket.quantity || ''}
                        onChange={(e) => updateTicket(index, 'quantity', parseInt(e.target.value, 10) || 0)}
                        placeholder="0"
                        className="w-full min-w-0 px-3 py-2.5 rounded-lg border border-slate-200 text-sm placeholder:text-slate-400 focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-smooth"
                      />
                    </td>
                    <td className="py-3 px-4 align-top">
                      <input
                        type="date"
                        value={ticket.salesStartDate}
                        onChange={(e) => updateTicket(index, 'salesStartDate', e.target.value)}
                        className="w-full min-w-0 px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-smooth"
                      />
                    </td>
                    <td className="py-3 px-4 align-top">
                      <input
                        type="date"
                        value={ticket.salesEndDate}
                        onChange={(e) => updateTicket(index, 'salesEndDate', e.target.value)}
                        className="w-full min-w-0 px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-smooth"
                      />
                    </td>
                    <td className="py-3 px-2 align-top">
                      <button
                        type="button"
                        onClick={() => removeTicket(index)}
                        className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-smooth"
                        aria-label="Remove ticket"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {errors.tickets && (
            <p className="text-sm text-red-600">{errors.tickets}</p>
          )}
        </>
      )}
    </div>
  );
}

