import { useState } from 'react'
import { Plus, Pencil, Trash2, CalendarDays } from 'lucide-react'
import Modal from '../components/Modal'
import { mockCategories } from '../services/api'

export default function Categories() {
  const [categories, setCategories] = useState(mockCategories)
  const [modal, setModal]   = useState<string | null>(null)
  const [editing, setEditing] = useState<any>(null)
  const [form, setForm]     = useState({ name: '', icon: '' })

  const openAdd  = () => { setForm({ name: '', icon: '' }); setModal('add') }
  const openEdit = (cat: any) => { setEditing(cat); setForm({ name: cat.name, icon: cat.icon }); setModal('edit') }
  const close    = () => { setModal(null); setEditing(null) }

  const handleSave = () => {
    if (!form.name.trim()) return
    if (modal === 'add') {
      setCategories([...categories, {
        id: Date.now(), name: form.name, icon: form.icon || '📁', events: 0,
        image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=300&fit=crop'
      }])
    } else {
      setCategories(categories.map((c: any) => c.id === (editing as any).id ? { ...c, ...form } : c))
    }
    close()
  }

  const handleDelete = (id: any) => setCategories(categories.filter((c: any) => c.id !== id))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="page-header-label">Management</p>
          <h1 className="page-title">Categories</h1>
          <p className="page-subtitle">{categories.length} categories</p>
        </div>
        <button onClick={openAdd} className="btn-primary">
          <Plus size={15} /> Add Category
        </button>
      </div>

      {/* Category Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="group relative overflow-hidden cursor-pointer transition-all duration-250 hover:-translate-y-1 hover:shadow-xl"
            style={{ borderRadius: '14px', border: '1px solid #DBDAE3', background: '#fff' }}
          >
            {/* Image */}
            <div className="relative overflow-hidden" style={{ height: '160px' }}>
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-350 group-hover:scale-105"
              />
              {/* Dark gradient overlay */}
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(30,10,60,0.75) 0%, rgba(30,10,60,0.1) 60%, transparent 100%)' }}
              />
              {/* Action buttons — appear on hover */}
              <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <button
                  onClick={(e) => { e.stopPropagation(); openEdit(cat) }}
                  className="w-8 h-8 flex items-center justify-center rounded-lg shadow transition-colors"
                  style={{ background: 'rgba(255,255,255,0.92)', color: '#1E0A3C' }}
                  title="Edit"
                >
                  <Pencil size={13} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDelete(cat.id) }}
                  className="w-8 h-8 flex items-center justify-center rounded-lg shadow transition-colors"
                  style={{ background: 'rgba(255,255,255,0.92)', color: '#D1410C' }}
                  title="Delete"
                >
                  <Trash2 size={13} />
                </button>
              </div>
              {/* Category name on image */}
              <div className="absolute bottom-3 left-3 right-3">
                <p style={{ color: '#fff', fontWeight: 800, fontSize: '16px', lineHeight: 1.3, letterSpacing: '-0.01em', fontFamily: 'inherit', textShadow: '0 1px 4px rgba(0,0,0,0.4)' }}>{cat.name}</p>
              </div>
            </div>

            {/* Card footer */}
            <div
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px', borderTop: '1px solid #EAECF0' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#6B7280' }}>
                <CalendarDays size={13} />
                <span style={{ fontSize: 12, fontWeight: 600, fontFamily: 'inherit', color: '#6B7280' }}>{cat.events} events</span>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', padding: '3px 9px', borderRadius: 6, background: '#F3F0FF', color: '#6D28D9', fontFamily: 'inherit' }}>
                Active
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      <Modal isOpen={!!modal} onClose={close} title={modal === 'add' ? 'Add Category' : 'Edit Category'}>
        <div className="space-y-4">
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#374151', marginBottom: 6, fontFamily: 'inherit' }}>Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="eb-input"
              placeholder="Category name"
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#374151', marginBottom: 6, fontFamily: 'inherit' }}>Icon (emoji)</label>
            <input
              type="text"
              value={form.icon}
              onChange={(e) => setForm({ ...form, icon: e.target.value })}
              className="eb-input"
              placeholder="e.g. 🎵"
            />
          </div>
          <div className="flex gap-2 pt-1">
            <button onClick={close} className="flex-1 btn-secondary" style={{ justifyContent: 'center' }}>
              Cancel
            </button>
            <button onClick={handleSave} className="flex-1 btn-primary" style={{ justifyContent: 'center' }}>
              {modal === 'add' ? 'Add' : 'Save'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
