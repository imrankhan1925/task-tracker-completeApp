import React from 'react';
import Image from 'next/image';
import cross from '../public/icons/dot.png';
import { themes } from '../app/themes'; // Import the themes object

export default function Menulist({ name, imageurl, getSelectedMenu, isSelected, notification, width, dueToday, overDue, theme }) {
  return (
    <div
      onClick={() => getSelectedMenu(name)}
      className={`ml-3 py-3 cursor-pointer  shadow-custom ${width ? 'w-[244px]' : 'w-[260px]'} flex items-center justify-between rounded-md 
        ${isSelected === name ? `${themes[theme].buttonBg} text-white  hover:${themes[theme].buttonBg}` : `${themes[theme].menuBtnBg} ${themes[theme].btnText}`}`}
    >
      <div className={`px-4 ${theme == 'black' && name != 'All tasks' && 'invert'} ${isSelected === name ? (name === 'All tasks' ? '' : 'invert') : ( theme != 'black' && name === 'All tasks' ? 'invert' : '')} `}>
      {imageurl}
      </div>
      <div className="text-lg font-medium flex-grow">
        {name}
      </div>
      <div className="relative">
        {name === 'Notification' && notification && (
          <Image src={cross} width={18} height={18} alt="not" />
        )}
        {(name === 'Due Today' || name === 'Overdue') && (
          <div className="rounded-full bg-red-600 text-white text-sm w-6 h-6 flex items-center justify-center mr-5">
            {name === 'Due Today' && dueToday}
            {name === 'Overdue' && overDue}
          </div>
        )}
      </div>
    </div>
  );
}
