import AdminWrapper from '@/AdminComponents/AdminWrapper'
import React from 'react'
import Hero from './Hero'
import HomeAboutUs from './HomeAboutUs'
import Heritage from './Heritage'

const HomePage = () => {
  return (
    <div>
      <AdminWrapper>
        <main className="space-y-10">
        <Hero className="border-b border-slate-400 pb-10" />
        <HomeAboutUs className="border-b border-slate-400 pb-10" />
        <Heritage className="border-b border-slate-400 pb-10" />
        </main>
      </AdminWrapper>
    </div>
  )
}

export default HomePage