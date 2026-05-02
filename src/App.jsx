import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { MapPin, Search } from "lucide-react";

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='min-h-screen flex items-center justify-center'>
        {/* CARD */}
        <div className='bg-white w-full max-w-md p-6 rounded-2xl shadow-lg'>
          {/* SEARCH SECTION */}
          <div className='flex items-center gap-2'>
            {/* INPUT WRAPPER */}
            <div className='relative flex-1'>
              <Search className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400'/>
              {/* input */}
              <input 
                type='text' 
                placeholder='Enter a city name' 
                className='w-full pl-10 pr-3 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500'/>
            </div>
            {/* LOCATION BUTTON */}
            <button className='bg-blue-500 p-3 rouded-lg text-white hover:bg_blue-600 transition'>
              <MapPin className='w-5 h-5'/>
            </button>
          </div>
        </div>
    </div>
  )
}

export default App
