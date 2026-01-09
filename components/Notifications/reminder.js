import React, { useState } from 'react'
import ShareByMe from './taskShareByMe';
import ShareWithMe from './taskShareWithMe';
import AllReminders from './allReminders';
import { themes } from '@/app/themes';
export default function Reminder({theme,userId,setClone}) {
  const [isReminder, setIsReminder] = useState(true);
  const [isShareWithMe, setShareWithMe] = useState(false);
  const [isShareByMe, setShareByMe] = useState(false);

  return (
    <div className='flex flex-col gap-4'>
    <div className='w-full flex flex-row rounded font-semibold flex-wrap gap-3 justify-around p-2 text-black '>
      <span onClick={()=>{setIsReminder(true),setShareByMe(false),setShareWithMe(false) }} className={` cursor-pointer  px-2 py-1 rounded ${isReminder?` ${themes[theme].buttonBg} text-white`:'bg-[#F6F6F6]'}`} >Reminders</span>
      <span onClick={()=>{setIsReminder(false),setShareByMe(false),setShareWithMe(true) }} className={` cursor-pointer  px-2 py-1 rounded ${isShareWithMe?` ${themes[theme].buttonBg} text-white`:'bg-[#F6F6F6]'}`}>Task Shared with me</span>
      <span onClick={()=>{setIsReminder(false),setShareByMe(true),setShareWithMe(false) }} className={` cursor-pointer  px-2 py-1 rounded ${isShareByMe?` ${themes[theme].buttonBg} text-white`:'bg-[#F6F6F6]'}`}>Task Shared by me</span>
      </div>
      <div className={`${isReminder ? 'w-[]' : 'hidden'}`}>
        <AllReminders theme={theme} userId={userId}/>
      </div>
      <div className={`${isShareByMe ? '' : 'hidden'}`}>
        <ShareByMe  theme={theme} userId={userId}/>
      </div>
      <div className={`${isShareWithMe ? '' : 'hidden'}`}>
        <ShareWithMe  theme={theme} userId={userId} setClone={setClone}/>
      </div>
    </div>
    
  )
}
