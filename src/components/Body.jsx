import React from 'react'
import { SideNav } from './SideNav'
import { MainContainer } from './MainContainer'

export const Body = () => {
  return (
    <div className="flex ">
        <SideNav/>
        <MainContainer/>
    </div>
  )
}
