import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronRight, ChevronLeft, Plus, Trash2, Upload, Check, Globe, MapPin } from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { useAuth } from '../../context/AuthContext'

const STEPS = ['Basic Info', 'Date & Location', 'Tickets', 'Media & Publish']

interface TicketForm {
  id: string; name: string; price: string; quantity: string; description: string
}

const CreateEventPage: React.FC = () => {
  const [step, setStep] = useState(0)
  const { showToast } = useToast()
  const { addNotification } = useAuth()
  const navigate = useNavigate()

  // Step 1
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')

  // Step 2
  const [startDate, setStartDate] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endDate, setEndDate] = useState('')
  const [endTime, setEndTime] = useState('')
  const [isOnline, setIsOnline] = useState(false)
  const [venue, setVenue] = useState('')
  const [city, setCity] = useState('')

  // Step 3
  const [tickets, setTickets] = useState<TicketForm[]>([
    { id: '1', name: 'General Admission', price: '0', quantity: '100', description: '' }
  ])

  // Step 4
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isPublic, setIsPublic] = useState(true)

  const addTicket = () => {
    setTickets(prev => [...prev, { id: Date.now().toString(), name: '', price: '0', quantity: '50', description: '' }])
  }

  const removeTicket = (id: string) => {
    setTickets(prev => prev.filter(t => t.id !== id))
  }

  const updateTicket = (id: string, field: keyof TicketForm, value: string) => {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, [field]: value } : t))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setImagePreview(url)
    }
  }

  const handlePublish = () => {
    showToast('Your event has been published! 🎉', 'success')
    addNotification('Event Created', `Your event "${title || 'Untitled Event'}" is now live!`, 'success')
    setTimeout(() => navigate('/dashboard'), 1500)
  }

  const canNext = () => {
    if (step === 0) return title.trim() && category
    if (step === 1) return startDate && startTime
    if (step === 2) return tickets.every(t => t.name.trim())
    return true
  }

  const categories = ['Music', 'Business', 'Technology', 'Food & Drink', 'Health & Wellness', 'Sports', 'Education', 'Performing & Visual Arts', 'Nightlife', 'Hobbies']

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-4 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-xl font-bold text-gray-900">Create New Event</h1>
        </div>
      </div>

      {/* Step progress */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center gap-0">
            {STEPS.map((s, i) => (
              <React.Fragment key={s}>
                <button
                  onClick={() => i <= step && setStep(i)}
                  className={`flex items-center gap-2 px-1 ${i <= step ? 'cursor-pointer' : 'cursor-default'}`}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    i < step ? 'bg-[#d1410c] text-white' :
                    i === step ? 'bg-[#d1410c] text-white ring-4 ring-orange-100' :
                    'bg-gray-200 text-gray-500'
                  }`}>
                    {i < step ? <Check className="w-3.5 h-3.5" /> : i + 1}
                  </div>
                  <span className={`text-xs font-semibold hidden sm:inline ${i === step ? 'text-gray-900' : i < step ? 'text-[#d1410c]' : 'text-gray-400'}`}>
                    {s}
                  </span>
                </button>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 ${i < step ? 'bg-[#d1410c]' : 'bg-gray-200'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Step 0: Basic Info */}
        {step === 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
            <h2 className="text-lg font-bold text-gray-900">Basic Information</h2>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Event Title *</label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Give your event a clear, descriptive name"
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#d1410c] focus:ring-1 focus:ring-[#d1410c] transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category *</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#d1410c] cursor-pointer bg-white"
              >
                <option value="">Select a category</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description *</label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Tell people what to expect at your event..."
                rows={5}
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#d1410c] focus:ring-1 focus:ring-[#d1410c] transition-colors resize-none"
              />
              <p className="text-xs text-gray-400 mt-1">{description.length} characters</p>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Tags</label>
              <input
                type="text"
                value={tags}
                onChange={e => setTags(e.target.value)}
                placeholder="Add tags separated by commas (e.g., networking, startup, tech)"
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#d1410c] transition-colors"
              />
              <p className="text-xs text-gray-400 mt-1">Tags help people discover your event</p>
            </div>
          </div>
        )}

        {/* Step 1: Date & Location */}
        {step === 1 && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
            <h2 className="text-lg font-bold text-gray-900">Date & Location</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Start Date *</label>
                <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#d1410c]" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Start Time *</label>
                <input type="time" value={startTime} onChange={e => setStartTime(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#d1410c]" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">End Date</label>
                <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#d1410c]" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">End Time</label>
                <input type="time" value={endTime} onChange={e => setEndTime(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#d1410c]" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Event Format</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setIsOnline(false)}
                  className={`flex items-center gap-3 p-4 border-2 rounded-xl transition-colors ${!isOnline ? 'border-[#d1410c] bg-orange-50' : 'border-gray-200 hover:border-gray-300'}`}
                >
                  <MapPin className={`w-5 h-5 ${!isOnline ? 'text-[#d1410c]' : 'text-gray-400'}`} />
                  <div className="text-left">
                    <p className={`text-sm font-bold ${!isOnline ? 'text-[#d1410c]' : 'text-gray-700'}`}>In-person</p>
                    <p className="text-xs text-gray-500">At a physical location</p>
                  </div>
                </button>
                <button
                  onClick={() => setIsOnline(true)}
                  className={`flex items-center gap-3 p-4 border-2 rounded-xl transition-colors ${isOnline ? 'border-[#d1410c] bg-orange-50' : 'border-gray-200 hover:border-gray-300'}`}
                >
                  <Globe className={`w-5 h-5 ${isOnline ? 'text-[#d1410c]' : 'text-gray-400'}`} />
                  <div className="text-left">
                    <p className={`text-sm font-bold ${isOnline ? 'text-[#d1410c]' : 'text-gray-700'}`}>Online</p>
                    <p className="text-xs text-gray-500">Virtual event</p>
                  </div>
                </button>
              </div>
            </div>

            {!isOnline && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Venue Name</label>
                  <input type="text" value={venue} onChange={e => setVenue(e.target.value)}
                    placeholder="e.g., The Grand Ballroom"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#d1410c]" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">City</label>
                  <input type="text" value={city} onChange={e => setCity(e.target.value)}
                    placeholder="City"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#d1410c]" />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 2: Tickets */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Ticket Types</h2>
                <button onClick={addTicket} className="flex items-center gap-1.5 text-sm font-semibold text-[#d1410c] hover:underline">
                  <Plus className="w-4 h-4" /> Add ticket type
                </button>
              </div>
              <div className="space-y-4">
                {tickets.map((ticket, i) => (
                  <div key={ticket.id} className="border border-gray-200 rounded-xl p-4 relative">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Ticket {i + 1}</span>
                      {tickets.length > 1 && (
                        <button onClick={() => removeTicket(ticket.id)} className="text-red-400 hover:text-red-600 p-1">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="col-span-2">
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Ticket Name *</label>
                        <input
                          type="text"
                          value={ticket.name}
                          onChange={e => updateTicket(ticket.id, 'name', e.target.value)}
                          placeholder="e.g., General Admission"
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#d1410c]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Price ($)</label>
                        <input
                          type="number"
                          min="0"
                          value={ticket.price}
                          onChange={e => updateTicket(ticket.id, 'price', e.target.value)}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#d1410c]"
                        />
                        {ticket.price === '0' && (
                          <p className="text-xs text-green-600 font-medium mt-0.5">This ticket is free</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Quantity</label>
                        <input
                          type="number"
                          min="1"
                          value={ticket.quantity}
                          onChange={e => updateTicket(ticket.id, 'quantity', e.target.value)}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#d1410c]"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Description (optional)</label>
                        <input
                          type="text"
                          value={ticket.description}
                          onChange={e => updateTicket(ticket.id, 'description', e.target.value)}
                          placeholder="What's included with this ticket?"
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#d1410c]"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Media & Publish */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
              <h2 className="text-lg font-bold text-gray-900">Event Image</h2>
              <div
                className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-[#d1410c] transition-colors cursor-pointer"
                onClick={() => document.getElementById('image-upload')?.click()}
              >
                {imagePreview ? (
                  <div className="relative">
                    <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
                    <p className="text-xs text-gray-500 mt-2">Click to change image</p>
                  </div>
                ) : (
                  <>
                    <Upload className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                    <p className="text-sm font-semibold text-gray-700">Upload event image</p>
                    <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 10MB · Recommended: 2160×1080px</p>
                  </>
                )}
                <input id="image-upload" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
              <h2 className="text-lg font-bold text-gray-900">Visibility</h2>
              <div className="space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="radio" name="visibility" checked={isPublic} onChange={() => setIsPublic(true)} className="mt-0.5 accent-[#d1410c]" />
                  <div>
                    <p className="text-sm font-bold text-gray-900">Public</p>
                    <p className="text-xs text-gray-500">Visible to everyone on Eventbrite</p>
                  </div>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="radio" name="visibility" checked={!isPublic} onChange={() => setIsPublic(false)} className="mt-0.5 accent-[#d1410c]" />
                  <div>
                    <p className="text-sm font-bold text-gray-900">Private</p>
                    <p className="text-xs text-gray-500">Only accessible with a direct link</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Preview card */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Preview</h2>
              <div className="border border-gray-200 rounded-lg overflow-hidden max-w-xs">
                <div className="h-32 bg-gray-200 overflow-hidden">
                  {imagePreview
                    ? <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    : <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center"><Upload className="w-8 h-8 text-gray-400" /></div>
                  }
                </div>
                <div className="p-3">
                  <p className="text-xs font-semibold text-[#d1410c]">{startDate || 'Date TBD'} · {startTime || 'Time TBD'}</p>
                  <h3 className="text-sm font-bold text-gray-900 mt-0.5 line-clamp-2">{title || 'Your event title'}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{isOnline ? 'Online' : city || 'Location TBD'}</p>
                  <p className="text-xs font-bold text-gray-800 mt-1">
                    {tickets[0]?.price === '0' ? 'Free' : `From $${tickets[0]?.price || '0'}`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={() => setStep(s => s - 1)}
            disabled={step === 0}
            className="flex items-center gap-2 border border-gray-300 text-gray-700 font-semibold px-5 py-2.5 rounded-full hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-sm"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>

          {step < STEPS.length - 1 ? (
            <button
              onClick={() => canNext() && setStep(s => s + 1)}
              disabled={!canNext()}
              className="flex items-center gap-2 bg-[#d1410c] text-white font-semibold px-6 py-2.5 rounded-full hover:bg-[#b83509] disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-sm"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handlePublish}
              className="flex items-center gap-2 bg-[#d1410c] text-white font-semibold px-6 py-2.5 rounded-full hover:bg-[#b83509] transition-colors text-sm"
            >
              <Check className="w-4 h-4" /> Publish Event
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default CreateEventPage
