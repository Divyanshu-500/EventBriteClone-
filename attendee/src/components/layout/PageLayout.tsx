import React from 'react'

interface PageLayoutProps {
  children: React.ReactNode
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '7xl' | 'full'
  className?: string
  noPadding?: boolean
}

const maxWidthMap = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  '7xl': 'max-w-7xl',
  full: 'max-w-full',
}

const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  maxWidth = '7xl',
  className = '',
  noPadding = false,
}) => {
  return (
    <div className={`${maxWidthMap[maxWidth]} mx-auto ${noPadding ? '' : 'px-4 sm:px-6 lg:px-8'} ${className}`}>
      {children}
    </div>
  )
}

export default PageLayout
