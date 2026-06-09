import React, { useContext } from 'react'
import { UserContext } from '../context/UserContext'
import Navbar from './Navbar'


const DashboardLayout = ({activeMenu, children}) => {

    const {user} = useContext(UserContext)
    

  return (
    <div>
        <Navbar activeMenu={activeMenu}/>
        {user && <div className='pt-4  px-4 mx-auto container '>{children}</div>  }
    </div>
  )
}

export default DashboardLayout
