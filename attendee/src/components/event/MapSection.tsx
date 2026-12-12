import React from 'react'
import { MapPin, ExternalLink, Navigation } from 'lucide-react'

interface MapSectionProps {
  venue: string
  address: string
  city: string
  latitude?: number
  longitude?: number
}

const MapSection: React.FC<MapSectionProps> = ({ venue, address, city, latitude, longitude }) => {
  const mapsQuery = encodeURIComponent(`${venue} ${address} ${city}`)
  const mapsUrl = `https://maps.google.com/?q=${mapsQuery}`

  return (
    <div className="rounded-xl overflow-hidden border border-gray-200">
      {/* Map placeholder */}
      <div className="relative w-full h-52 bg-gradient-to-br from-blue-50 to-blue-100">
        {/* Grid overlay to look like a map */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />
        {/* Streets simulation */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3/4 h-0.5 bg-white/60 absolute" style={{ top: '35%' }} />
          <div className="w-3/4 h-0.5 bg-white/60 absolute" style={{ top: '55%' }} />
          <div className="w-0.5 h-3/4 bg-white/60 absolute" style={{ left: '30%' }} />
          <div className="w-0.5 h-3/4 bg-white/60 absolute" style={{ left: '65%' }} />
          {/* Pin */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-10 h-10 bg-[#d1410c] rounded-full flex items-center justify-center shadow-lg">
              <MapPin className="w-5 h-5 text-white fill-white" />
            </div>
            <div className="w-2 h-3 bg-[#d1410c] -mt-1 clip-triangle" />
          </div>
        </div>
      </div>

      {/* Address info */}
      <div className="bg-white p-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-gray-900">{venue}</p>
          <p className="text-xs text-gray-500 mt-0.5">{address}</p>
          <p className="text-xs text-gray-500">{city}</p>
        </div>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs font-semibold text-[#3d5af1] hover:underline flex-shrink-0"
        >
          <Navigation className="w-3.5 h-3.5" />
          Directions
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  )
}

export default MapSection
