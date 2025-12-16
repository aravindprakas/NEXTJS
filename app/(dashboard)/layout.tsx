import React from 'react'
import DashboardNavbar from '../../components/DashBoardNavBar';

const DashboardNavbarUI = ({children} : {children: React.ReactNode}) => {
  return (
    <>
    <DashboardNavbar />
    {children}
    </>
  )
}

export default DashboardNavbarUI