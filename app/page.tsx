'use client';
import React,{useEffect} from 'react';
import { useRouter } from 'next/navigation';

const App: React.FC = () => {
  const router = useRouter();
  useEffect(()=>{
    router.push('/index');
  },[router])
  return (
    <div className='app'></div>
  );
};
export default App;
