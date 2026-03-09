import { useState } from 'react';
import Header from './components/Header/Header';
import DetailsWeath from './components/DetailsWeath/DetailsWeath';
import MainInfo from './components/MainInfo/MainInfo';
import CardsDay from './components/CardsDay/CardsDay';
import './App.css'  




const App: React.FC = () =>  {
  const [isDark, setDark] = useState(true)
  const toggleTheme = () => setDark(!isDark)
  return (
    <div className={`${isDark ? 'dark' : ''} min-h-screen transition-colors duration-300`}>
<div className='bg-white dark:bg-[#0D1117] min-h-screen flex justify-center py-10'>
  <div className='w-full max-w-[1200px] px-5'>
    <Header toggleTheme={toggleTheme} isDark={isDark}/> 
    <div className='flex flex-col lg:flex-row gap-8 mt-10'>
      <DetailsWeath/>
      <MainInfo/>
    </div>
    <CardsDay/>
  </div>
</div>
    </div>
 
  )
}

export default App
