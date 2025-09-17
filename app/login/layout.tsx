'use client'
import React from 'react';

const RootLayout = ({ children }: React.PropsWithChildren) => {
  return (<div className='login'>{children}</div>)
}

export default RootLayout;
