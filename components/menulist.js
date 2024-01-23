
import React, { useEffect, useState } from 'react';
import Image from 'next/image'; // Import the 'next/image' component
import cross from '../public/icons/dot.png';

export default function Menulist({ name, imageurl, getSelectedMenu, isSelected,notification,width }) {

  return (
    <div onClick={() => { getSelectedMenu(name), isSelected=name }} className={`ml-3 py-3 cursor-pointer hover:bg-slate-200 shadow-custom ${width?'w-[244px]':'w-[260px]'} flex flex-row rounded-md ${isSelected === name ? 'bg-yellow-500 text-white hover:bg-yellow-500' : 'bg-white text-black'}`}>
      <div className={`px-4 ${isSelected === name ? (name === 'All tasks' ? '' : 'invert') : (name === 'All tasks' ? 'invert' : '')}`}>{imageurl}</div>
      <div className='text-lg font-medium flex flex-row justify-between'>
        {name}
        <div> {name === 'Notification' && notification === true && <Image src={cross} width={8} height={8} alt='not' />}</div>
      </div>
    </div>
  );
}
