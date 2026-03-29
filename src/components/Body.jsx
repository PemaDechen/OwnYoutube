import React from 'react'
import { SideNav } from './SideNav'
import { MainContainer } from './MainContainer'
import { WatchPage } from './WatchPage'
import { Outlet } from 'react-router-dom'

export const Body = () => {
  return (
    <div className="flex ">
        <SideNav/>
        <Outlet/>
    </div>
  )
}
