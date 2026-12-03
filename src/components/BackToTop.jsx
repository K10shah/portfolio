import React, { useEffect, useState } from 'react'
import { ArrowUpIcon } from './Icons'

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="back-to-top">
      <ArrowUpIcon className="w-5 h-5" />
    </button>
  )
}

export default BackToTop
