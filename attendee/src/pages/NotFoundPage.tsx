import React from 'react'
import { Link } from 'react-router-dom'
import { Search, Home, ArrowLeft } from 'lucide-react'

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 bg-white">
      <div className="text-center max-w-md">
        {/* Illustration */}
        <div className="relative w-40 h-40 mx-auto mb-8">
          <div className="w-40 h-40 bg-orange-50 rounded-full flex items-center justify-center">
            <Search className="w-20 h-20 text-[#d1410c] opacity-30" />
          </div>
          <div className="absolute -top-2 -right-2 w-12 h-12 bg-[#d1410c] rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white font-black text-lg">!</span>
          </div>
        </div>

        <h1 className="text-6xl font-black text-gray-900 mb-3">404</h1>
        <h2 className="text-xl font-bold text-gray-700 mb-3">Page not found</h2>
        <p className="text-sm text-gray-500 mb-8 leading-relaxed">
          Oops! The page you're looking for doesn't exist or has been moved.
          Let's get you back to exploring amazing events.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 font-bold px-5 py-2.5 rounded-full hover:border-gray-500 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" /> Go Back
          </button>
          <Link
            to="/"
            className="flex items-center justify-center gap-2 bg-[#d1410c] text-white font-bold px-5 py-2.5 rounded-full hover:bg-[#b83509] transition-colors text-sm"
          >
            <Home className="w-4 h-4" /> Home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage
