import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const WebhooksPage: React.FC = () => {
  const [showAdd, setShowAdd] = useState(false);
  const [activeActions, setActiveActions] = useState<string[]>([]);

  const webhookActions = [
    "attendee.updated",
    "attendee.checked_in",
    "attendee.checked_out",
    "event.created",
    "event.published",
    "event.unpublished",
    "event.updated",
    "order.placed",
    "order.refunded",
    "order.updated",
    "organizer.updated",
    "ticket_class.created",
    "ticket_class.deleted",
    "ticket_class.updated",
    "venue.updated"
  ];

  const toggleAction = (action: string) => {
    if (activeActions.includes(action)) {
      setActiveActions(activeActions.filter(a => a !== action));
    } else {
      setActiveActions([...activeActions, action]);
    }
  };

  const toggleAll = () => {
    if (activeActions.length === webhookActions.length) {
      setActiveActions([]);
    } else {
      setActiveActions(webhookActions);
    }
  };

  if (showAdd) {
    return (
      <div className="max-w-7xl px-4 md:px-8 pt-12 pb-12">
        <div className="flex items-baseline gap-4 mb-2 lg:ml-8">
          <h1 className="text-[52px] font-black text-[#1e0a3c] tracking-tight">Add Webhook</h1>
          <button
            onClick={() => setShowAdd(false)}
            className="text-blue-600 text-sm font-medium hover:underline pt-2"
          >
            « Manage Webhooks
          </button>
        </div>
        <div className="h-[1px] bg-[#dbdae3] w-full mb-4 lg:ml-12" />

        <div className="max-w-2xl space-y-4 lg:ml-12">
          <div className="space-y-2">
            <label className="text-sm text-black">Payload URL</label>
            <input
              type="text"
              placeholder="http://"
              className="w-full border border-gray-300 rounded-sm px-3 py-2 text-sm outline-none focus:border-[#3d5af1]"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-black">Event</label>
            <div className="relative">
              <select className="w-full border border-gray-300 rounded-sm px-3 py-2 text-sm appearance-none outline-none focus:border-[#3d5af1] bg-white pr-10">
                <option>All Events</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-[14px] font-normal text-black">Actions</h3>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="all-actions"
                  checked={activeActions.length === webhookActions.length}
                  onChange={toggleAll}
                  className="w-4 h-4 accent-[#3d5af1]"
                />
                <label htmlFor="all-actions" className="text-sm text-black cursor-pointer">
                  Click to activate all actions
                </label>
              </div>

              <div className="space-y-2 pl-1">
                {webhookActions.map((action, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id={`action-${index}`}
                      checked={activeActions.includes(action)}
                      onChange={() => toggleAction(action)}
                      className="w-3.5 h-3.5 accent-[#3d5af1]"
                    />
                    <label htmlFor={`action-${index}`} className="text-sm text-[#39364f] cursor-pointer">
                      {action}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button className="bg-[#d1410c] hover:bg-[#b0370a] text-white font-semibold px-8 py-2 rounded-sm text-sm shadow-sm transition-colors">
              Add Webhook
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl lg:ml-8 px-4 md:px-8 pt-12 pb-12">
      <h1 className="text-[52px] font-black text-[#1e0a3c] tracking-tight mb-2">Manage Webhooks</h1>
      <div className="h-[1px] bg-[#eeedf2] w-full mb-8" />

      <div className="space-y-4">
        <button
          onClick={() => setShowAdd(true)}
          className="bg-[#d1410c] hover:bg-[#b0370a] text-white font-bold px-6 py-2.5 rounded-[4px] text-[14px] shadow-sm transition-colors"
        >
          Add webhook
        </button>

        <div className="bg-white">
          <div className="grid grid-cols-3 bg-[#f8f7fa] border-b border-[#eeedf2] px-4 py-2">
            <div></div> {/* Empty Col 1 to push Action to center */}
            <div className="text-[13px] font-medium text-[#6f7287] text-center">Action</div>
            <div className="text-[13px] font-medium text-[#6f7287] text-right">Payload URI</div>
          </div>
          <div className="px-4 py-12 text-center text-[14px] text-[#6f7287]">
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebhooksPage;
