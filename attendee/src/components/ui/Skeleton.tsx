import React from 'react'

interface SkeletonProps {
  className?: string
}

const Skeleton: React.FC<SkeletonProps> = ({ className = '' }) => (
  <div className={`animate-pulse bg-gray-200 rounded ${className}`} />
)

export const EventCardSkeleton: React.FC = () => (
  <div className="rounded-lg overflow-hidden bg-white border border-gray-100">
    <Skeleton className="aspect-video w-full rounded-none" />
    <div className="p-3 space-y-2">
      <Skeleton className="h-3 w-2/5" />
      <Skeleton className="h-4 w-4/5" />
      <Skeleton className="h-3 w-1/2" />
      <div className="flex justify-between pt-1">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  </div>
)

export const EventGridSkeleton: React.FC<{ count?: number; cols?: number }> = ({ count = 8, cols = 4 }) => {
  const colClass = { 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4' }[cols] || 'grid-cols-4'
  return (
    <div className={`grid ${colClass} gap-4`}>
      {Array.from({ length: count }).map((_, i) => <EventCardSkeleton key={i} />)}
    </div>
  )
}

export const HeroSkeleton: React.FC = () => (
  <Skeleton className="w-full h-80" />
)

export const TextSkeleton: React.FC<{ lines?: number }> = ({ lines = 3 }) => (
  <div className="space-y-2">
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton key={i} className={`h-4 ${i === lines - 1 ? 'w-3/4' : 'w-full'}`} />
    ))}
  </div>
)

export default Skeleton
