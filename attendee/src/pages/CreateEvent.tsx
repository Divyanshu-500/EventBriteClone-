import type * as React from 'react';
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import StepIndicator from '../components/StepIndicator';
import TicketForm from '../components/TicketForm';
import { EVENT_CATEGORIES } from '../data/dummyEvents';
import type { EventFormData } from '../types';

const initialForm: EventFormData = {
  title: '',
  category: '',
  description: '',
  startDate: '',
  startTime: '',
  endDate: '',
  endTime: '',
  timezone: 'UTC',
  isOnline: false,
  venue: '',
  address: '',
  city: '',
  country: '',
  location: '',
  organizerName: '',
  tickets: [],
  tags: [],
  isPublic: true,
  galleryFiles: [],
  galleryPreviews: [],
  videoUrl: '',
};

function validateStep1(data: EventFormData): Record<string, string> {
  const err: Record<string, string> = {};
  if (!data.title.trim()) err.title = 'Event title is required';
  if (!data.category) err.category = 'Please select a category';
  if (!data.description.trim()) err.description = 'Description is required';
  if (!data.startDate) err.startDate = 'Start date is required';
  if (!data.startTime) err.startTime = 'Start time is required';
  if (!data.endDate) err.endDate = 'End date is required';
  if (!data.endTime) err.endTime = 'End time is required';
  if (!data.location.trim()) err.location = 'Location is required';
  if (!data.organizerName.trim()) err.organizerName = 'Organizer name is required';
  return err;
}

function validateStep2(data: EventFormData): Record<string, string> {
  const err: Record<string, string> = {};
  if (!data.tickets.length) {
    err.tickets = 'Add at least one ticket type';
    return err;
  }
  for (let i = 0; i < data.tickets.length; i++) {
    if (!data.tickets[i].name?.trim()) err[`ticket_${i}_name`] = 'Ticket name required';
    if (data.tickets[i].quantity <= 0) err[`ticket_${i}_qty`] = 'Quantity must be > 0';
  }
  return err;
}

export default function CreateEvent() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<EventFormData>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [dragActive, setDragActive] = useState(false);

  const updateForm = useCallback((updates: Partial<EventFormData>) => {
    setForm((prev) => ({ ...prev, ...updates }));
    setErrors((prev) => {
      const next = { ...prev };
      Object.keys(updates).forEach((k) => delete next[k]);
      return next;
    });
  }, []);

  const handleNext = () => {
    if (step === 1) {
      const e = validateStep1(form);
      if (Object.keys(e).length) {
        setErrors(e);
        return;
      }
      setStep(2);
    } else if (step === 2) {
      const e = validateStep2(form);
      if (Object.keys(e).length) {
        setErrors(e);
        return;
      }
      setStep(3);
    } else if (step === 3) {
      setStep(4);
    }
  };

  const handlePublish = () => {
    toast.success('Event published successfully!');
    setForm(initialForm);
    setStep(1);
    navigate('/my-events');
  };

  const handleBannerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    updateForm({ bannerFile: file, bannerPreview: url });
  };

  const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    const urls = files.map((f) => URL.createObjectURL(f));
    updateForm({
      galleryFiles: [...form.galleryFiles, ...files],
      galleryPreviews: [...form.galleryPreviews, ...urls],
    });
  };

  const removeGalleryImage = (index: number) => {
    URL.revokeObjectURL(form.galleryPreviews[index]);
    updateForm({
      galleryFiles: form.galleryFiles.filter((_, i) => i !== index),
      galleryPreviews: form.galleryPreviews.filter((_, i) => i !== index),
    });
  };

  const handleDrop = useCallback(
    (e: React.DragEvent, type: 'banner' | 'gallery') => {
      e.preventDefault();
      setDragActive(false);
      const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith('image/'));
      if (type === 'banner' && files[0]) {
        const url = URL.createObjectURL(files[0]);
        updateForm({ bannerFile: files[0], bannerPreview: url });
      }
      if (type === 'gallery' && files.length) {
        const urls = files.map((f) => URL.createObjectURL(f));
        updateForm({
          galleryFiles: [...form.galleryFiles, ...files],
          galleryPreviews: [...form.galleryPreviews, ...urls],
        });
      }
    },
    [form.galleryFiles, form.galleryPreviews, updateForm]
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };
  const handleDragLeave = () => setDragActive(false);

  return (
    <div className="max-w-3xl mx-auto">
      <StepIndicator currentStep={step} />

      <div className="rounded-xl border border-slate-200 bg-white p-6 lg:p-8 shadow-sm">
        {/* Step 1 – Event Details */}
        {step === 1 && (
          <div className="space-y-5 animate-in">
            <h2 className="text-lg font-semibold text-slate-800">Event Details</h2>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Event Title *</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => updateForm({ title: e.target.value })}
                placeholder="e.g. Annual Tech Conference"
                className={`w-full px-4 py-2.5 rounded-lg border ${errors.title ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500`}
              />
              {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Category *</label>
              <select
                value={form.category}
                onChange={(e) => updateForm({ category: e.target.value })}
                className={`w-full px-4 py-2.5 rounded-lg border ${errors.category ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500`}
              >
                <option value="">Select category</option>
                {EVENT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Description *</label>
              <textarea
                value={form.description}
                onChange={(e) => updateForm({ description: e.target.value })}
                rows={4}
                placeholder="Describe your event..."
                className={`w-full px-4 py-2.5 rounded-lg border ${errors.description ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500`}
              />
              {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Start Date *</label>
                <input
                  type="date"
                  value={form.startDate}
                  onChange={(e) => updateForm({ startDate: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-lg border ${errors.startDate ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500`}
                />
                {errors.startDate && <p className="mt-1 text-sm text-red-600">{errors.startDate}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Start Time *</label>
                <input
                  type="time"
                  value={form.startTime}
                  onChange={(e) => updateForm({ startTime: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-lg border ${errors.startTime ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500`}
                />
                {errors.startTime && <p className="mt-1 text-sm text-red-600">{errors.startTime}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">End Date *</label>
                <input
                  type="date"
                  value={form.endDate}
                  onChange={(e) => updateForm({ endDate: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-lg border ${errors.endDate ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500`}
                />
                {errors.endDate && <p className="mt-1 text-sm text-red-600">{errors.endDate}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">End Time *</label>
                <input
                  type="time"
                  value={form.endTime}
                  onChange={(e) => updateForm({ endTime: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-lg border ${errors.endTime ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500`}
                />
                {errors.endTime && <p className="mt-1 text-sm text-red-600">{errors.endTime}</p>}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Location *</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => updateForm({ location: e.target.value })}
                placeholder="Venue name and address"
                className={`w-full px-4 py-2.5 rounded-lg border ${errors.location ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500`}
              />
              {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Organizer Name *</label>
              <input
                type="text"
                value={form.organizerName}
                onChange={(e) => updateForm({ organizerName: e.target.value })}
                placeholder="Your or organization name"
                className={`w-full px-4 py-2.5 rounded-lg border ${errors.organizerName ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500`}
              />
              {errors.organizerName && <p className="mt-1 text-sm text-red-600">{errors.organizerName}</p>}
            </div>
          </div>
        )}

        {/* Step 2 – Tickets */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-slate-800">Tickets</h2>
            <TicketForm
              tickets={form.tickets}
              onTicketsChange={(tickets) => updateForm({ tickets })}
              errors={errors}
            />
          </div>
        )}

        {/* Step 3 – Media */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-slate-800">Media</h2>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Event Banner Image</label>
              <div
                onDrop={(e) => handleDrop(e, 'banner')}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-smooth ${
                  dragActive ? 'border-primary-500 bg-primary-50' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                {form.bannerPreview ? (
                  <div className="relative inline-block">
                    <img
                      src={form.bannerPreview}
                      alt="Banner preview"
                      className="max-h-48 rounded-lg object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => updateForm({ bannerFile: null, bannerPreview: undefined })}
                      className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600"
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="text-slate-500 mb-2">Drag and drop or click to upload</p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleBannerChange}
                      className="hidden"
                      id="banner-upload"
                    />
                    <label
                      htmlFor="banner-upload"
                      className="cursor-pointer inline-flex px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition"
                    >
                      Choose file
                    </label>
                  </>
                )}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Gallery Images</label>
              <div
                onDrop={(e) => handleDrop(e, 'gallery')}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className={`border-2 border-dashed rounded-xl p-6 text-center transition-smooth ${
                  dragActive ? 'border-primary-500 bg-primary-50' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <p className="text-slate-500 mb-2">Drag and drop or click to add gallery images</p>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleGalleryChange}
                  className="hidden"
                  id="gallery-upload"
                />
                <label
                  htmlFor="gallery-upload"
                  className="cursor-pointer inline-flex px-4 py-2 rounded-lg bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200"
                >
                  Add images
                </label>
              </div>
              {form.galleryPreviews.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-3">
                  {form.galleryPreviews.map((url, i) => (
                    <div key={i} className="relative">
                      <img src={url} alt={`Gallery ${i + 1}`} className="w-20 h-20 object-cover rounded-lg" />
                      <button
                        type="button"
                        onClick={() => removeGalleryImage(i)}
                        className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center hover:bg-red-600"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Event Video URL (optional)</label>
              <input
                type="url"
                value={form.videoUrl}
                onChange={(e) => updateForm({ videoUrl: e.target.value })}
                placeholder="https://..."
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500"
              />
            </div>
          </div>
        )}

        {/* Step 4 – Publish summary */}
        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-slate-800">Event Summary</h2>
            <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
              {form.bannerPreview && (
                <img
                  src={form.bannerPreview}
                  alt="Banner"
                  className="w-full aspect-video object-cover"
                />
              )}
              <div className="p-6 space-y-3">
                <p className="text-2xl font-semibold text-slate-800">{form.title || 'Untitled Event'}</p>
                <p className="text-slate-600">
                  {form.startDate && form.startTime
                    ? new Date(`${form.startDate}T${form.startTime}`).toLocaleString()
                    : '—'} – {form.endDate && form.endTime ? new Date(`${form.endDate}T${form.endTime}`).toLocaleString() : '—'}
                </p>
                <p className="text-slate-600">{form.location || '—'}</p>
                <div className="pt-2">
                  <p className="text-sm font-medium text-slate-700 mb-1">Tickets</p>
                  <ul className="text-sm text-slate-600 space-y-1">
                    {form.tickets.map((t, i) => (
                      <li key={i}>
                        {t.name} — ${t.price} × {t.quantity} available
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-between">
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            disabled={step === 1}
            className="px-5 py-2.5 rounded-lg border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-smooth"
          >
            Back
          </button>
          {step < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition"
            >
              Next
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePublish}
              className="px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition"
            >
              Publish Event
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

