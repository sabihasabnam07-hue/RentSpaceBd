import React from 'react'
import { Outlet } from 'react-router-dom'

function MainLayouts() {
  return (
    <div>
      <div>
        navbar
      </div>
      <Outlet></Outlet>
      <div>
        Footer
      </div>
    </div>
  )
}

export default MainLayouts