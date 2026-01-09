import React, { useEffect, useState } from 'react';
import { parseCookies } from 'nookies';
import { themes } from '../app/themes'; // Adjust the path if necessary

export default function CreateNewTaskHead({ isDyslexiaMode, setIsDyslexiaMode, openForm, username, setTheme, theme }) {
  const cookies = parseCookies();
  const uname = cookies.username;
  const [name, setName] = useState('');
  // const [isDyslexiaMode, setIsDyslexiaMode] = useState(false);

  useEffect(() => {
    setName(uname);
  }, [uname]);

  const handleToggle = () => {
    setIsDyslexiaMode(!isDyslexiaMode);
  };
  return (
    <div className={`mt-8 shadow-custom m-5 rounded-md p-5 ${themes[theme].cardBg} ${themes[theme].text}  flex flex-col gap-5`}>
      <div className='flex items-center justify-between'>
        <div className={` text-3xl font-semibold`}>Hi {name}!</div>
        <div className=' md:w-[40%] md:flex  justify-between'>
          <div className='flex flex-col items-end'>
            <div className='text-lg font-medium mb-2'>Colour Themes</div>

            <div className='flex gap-2'>
              <button
                className='w-8 h-8 bg-yellow-500 '
                onClick={() => setTheme('yellow')}
              ></button>
              <button
                className='w-8 h-8 bg-black '
                onClick={() => setTheme('black')}
              ></button>
              <button
                className='w-8 h-8 bg-[#7DCAF8]'
                onClick={() => setTheme('ocean')}
              ></button>
              <button
                className='w-8 h-8 bg-[#FFBD3D8A] '
                onClick={() => setTheme('desert')}
              ></button>

            </div>
          </div>
          <div className='flex items-center flex-col gap-2'>
            <div className='text-lg font-medium'>Dyslexia Mode</div>

            <div
              onClick={handleToggle}
              className={`${isDyslexiaMode ? themes[theme].buttonBg : 'bg-slate-300'} w-14 h-8 flex items-center  rounded-full p-1 cursor-pointer transition-colors duration-300`}
            >
              <div
                className={`bg-white w-6 h-6 rounded-full shadow-md transform transition-transform duration-300 ${isDyslexiaMode ? 'translate-x-6' : 'translate-x-0'}`}
              ></div>
            </div>
          </div>
        </div>
      </div>
      <div className={` font-normal text-lg `}>
        Welcome back to your organized task management hub.
      </div>
      <div
        onClick={openForm}
        className={`${themes[theme].buttonBg} cursor-pointer font-semibold text-lg px-5 py-3  w-fit rounded-md text-white`}
      >
        Create a new task
      </div>
    </div>
  );
}
