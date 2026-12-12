import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

const SignupPage: React.FC = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const { signup } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const validate = () => {
    const e: Record<string, string> = {}
    if (!name.trim()) e.name = 'Full name is required'
    if (!email) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Enter a valid email'
    if (!password) e.password = 'Password is required'
    else if (password.length < 8) e.password = 'Password must be at least 8 characters'
    if (password !== confirm) e.confirm = 'Passwords do not match'
    if (!agreed) e.agreed = 'Please accept the terms'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await signup(name, email, password)
      showToast('Account created successfully! 🎉', 'success')
      navigate('/')
    } catch {
      showToast('Error creating account', 'error')
    } finally {
      setLoading(false)
    }
  }

  const strength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3
  const strengthColors = ['', 'bg-red-400', 'bg-yellow-400', 'bg-green-500']
  const strengthLabels = ['', 'Weak', 'Fair', 'Strong']

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/">
            <svg viewBox="0 0 129 32" className="h-9 text-[#d1410c] mx-auto" fill="currentColor">
              <path d="M62.3 6.3h-3.8V4.6c0-1.3.5-1.8 1.8-1.8h2V.2H59c-3 0-4.5 1.4-4.5 4.3v1.8h-2.2v2.6h2.2v12.9h4V8.9h3.8V6.3zM47.1 6.1c-1.8 0-3.4.7-4.5 2l-.2-1.8h-3.5v15.5h4V12.6c0-2.4 1.3-3.8 3.4-3.8.5 0 1 .1 1.5.2l.4-3.7c-.4-.1-.8-.2-1.1-.2zM29.1 5.9c-4.6 0-7.8 3.3-7.8 8 0 4.8 3.2 8.1 8 8.1 2.4 0 4.4-.8 5.9-2.3l-2.2-2.3c-1 .9-2.2 1.5-3.6 1.5-2.2 0-3.7-1.2-4.1-3.3h10.6c.1-.5.1-1 .1-1.4 0-5-2.9-8.3-6.9-8.3zm-3.8 6.6c.4-2.1 1.8-3.5 3.7-3.5 2 0 3.2 1.3 3.3 3.5h-7zM12.8 18.2L9.3 6.3H5L9.8 21.8h5.8L20.4 6.3h-4.2l-3.4 11.9zM73.8 5.9c-4.5 0-7.7 3.3-7.7 8 0 4.8 3.2 8.1 7.7 8.1s7.7-3.3 7.7-8.1c0-4.7-3.2-8-7.7-8zm0 13c-2.2 0-3.7-1.9-3.7-5s1.5-5 3.7-5 3.7 1.9 3.7 5-1.5 5-3.7 5zM99.5 5.9c-1.8 0-3.4.8-4.4 2.2-.8-1.4-2.3-2.2-4.1-2.2-1.7 0-3.1.7-4.1 1.9l-.2-1.5h-3.5v15.5h4V12.4c0-2.2 1.1-3.5 2.9-3.5 1.7 0 2.6 1.1 2.6 3.2v9.7h4v-9.4c0-2.2 1.1-3.5 2.8-3.5 1.7 0 2.6 1.1 2.6 3.2v9.7h4v-10c0-3.7-2.1-5.9-5.6-5.9zM115.9 5.9c-1.8 0-3.4.7-4.5 2l-.2-1.8h-3.5v21.7h4v-8c.9 1 2.2 1.6 3.9 1.6 3.8 0 6.5-3.1 6.5-8 0-4.8-2.6-7.5-6.2-7.5zm-.8 12.8c-2 0-3.4-1.6-3.4-5 0-3.3 1.4-4.9 3.4-4.9s3.3 1.7 3.3 4.9c0 3.3-1.2 5-3.3 5zM128.5 0h-4v21.8h4V0z"/>
            </svg>
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Create your account</h1>
          <p className="text-sm text-gray-500 mb-6">Join millions of people using Eventbrite</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe"
                  className={`w-full pl-10 pr-3 py-2.5 border rounded-lg text-sm outline-none transition-colors ${errors.name ? 'border-red-400' : 'border-gray-300 focus:border-[#d1410c]'}`} />
              </div>
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"
                  className={`w-full pl-10 pr-3 py-2.5 border rounded-lg text-sm outline-none transition-colors ${errors.email ? 'border-red-400' : 'border-gray-300 focus:border-[#d1410c]'}`} />
              </div>
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Min. 8 characters"
                  className={`w-full pl-10 pr-10 py-2.5 border rounded-lg text-sm outline-none transition-colors ${errors.password ? 'border-red-400' : 'border-gray-300 focus:border-[#d1410c]'}`} />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2">
                  {showPass ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
                </button>
              </div>
              {password && (
                <div className="mt-1.5">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3].map(i => <div key={i} className={`h-1 flex-1 rounded-full ${i <= strength ? strengthColors[strength] : 'bg-gray-200'}`} />)}
                  </div>
                  <p className={`text-xs font-medium ${strength === 1 ? 'text-red-500' : strength === 2 ? 'text-yellow-600' : 'text-green-600'}`}>{strengthLabels[strength]}</p>
                </div>
              )}
              {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type={showPass ? 'text' : 'password'} value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Repeat your password"
                  className={`w-full pl-10 pr-3 py-2.5 border rounded-lg text-sm outline-none transition-colors ${errors.confirm ? 'border-red-400' : 'border-gray-300 focus:border-[#d1410c]'}`} />
              </div>
              {errors.confirm && <p className="text-xs text-red-500 mt-1">{errors.confirm}</p>}
            </div>

            <label className="flex items-start gap-2.5 cursor-pointer">
              <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} className="mt-0.5 w-4 h-4 accent-[#d1410c]" />
              <span className="text-xs text-gray-600">
                I agree to Eventbrite's{' '}
                <a href="#" className="text-[#3d5af1] hover:underline">Terms of Service</a> and{' '}
                <a href="#" className="text-[#3d5af1] hover:underline">Privacy Policy</a>
              </span>
            </label>
            {errors.agreed && <p className="text-xs text-red-500">{errors.agreed}</p>}

            <button type="submit" disabled={loading}
              className="w-full bg-[#d1410c] text-white font-bold py-3 rounded-full hover:bg-[#b83509] disabled:opacity-70 transition-colors text-sm flex items-center justify-center gap-2 mt-1">
              {loading ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Creating account...</> : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-[#d1410c] font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default SignupPage
