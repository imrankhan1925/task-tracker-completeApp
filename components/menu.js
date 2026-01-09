import React, { useEffect, useState, useRef } from 'react'
import Menulist from './menulist'
import ima from '@/public/icons/alltasks.svg'
import duetoday from '@/public/icons/duetoday.svg'
import archive from '@/public/icons/archive.svg'
import alarm from '@/public/icons/alarm.svg'
import logout from '@/public/icons/logout.svg'
import cross from '@/public/icons/cross.svg'
import bookshelf from '@/public/icons/bookshelf.svg'
import up from '@/public/icons/up.svg'
import down from '@/public/icons/down.svg'
import overdue from '@/public/icons/overdue.svg'
import { parseCookies } from 'nookies'
import subject from '@/public/icons/subject.svg'
import Image from 'next/image'
import { allSubjectsOfUser } from '@/lib/actions/user.actions'
import Loading from './Loading'
import { themes } from '@/app/themes'
const Menu = React.memo(({ userId, openMenu, getmenuItem, selected, allSubjects, showReminder, dueToday, overDue, theme }) => {
  const [subjects, setsubjects] = useState(["jf", "ff"]);
  const [openBooks, setOpenBooks] = useState(false);
  useEffect(() => {
    async function fetchPrograms() {
      try {
        const allPrograms = await allSubjectsOfUser(userId);
        //("all programs in menu are ",allPrograms);
        //("all subjects passed are ",allSubjects);
        setsubjects(allPrograms);
      } catch (error) {
        console.error('Error fetching programs:', error);
      }
    }

    fetchPrograms();
  }, [allSubjects]);
  const dropdownRef = useRef(null);

  const closeDropdown = () => {
    // setIsOpenstatus(false);
    openMenu(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        closeDropdown();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  const [notification, setnoti] = useState(false);
  useEffect(() => {
    const cookies = parseCookies();
    const noti = cookies.Notification;
    setnoti(noti === 'true'); // Assuming the cookie value is a string representing a boolean
    //("notification is get cookies is ", noti);

  }, [showReminder, selected]);
  return (
    <div ref={dropdownRef} className={`${themes[theme].cardBg}  w-[300px]  flex flex-col gap-4 shadow-custom min-h-screen max-h-fit pb-[100px] pt-[30px] pl-[10px] overflow-y-auto   max-md:items-start z-50`}>
      <div className={`${theme == 'black' ? 'invert' : ''} flex flex-row gap-3 px-5 py-5 w-[244px]`}>
        <div onClick={() => { openMenu(false) }} className='md:hidden cursor-pointer  my-auto'>
          <Image src={cross} width={15} height={15} alt='X' /></div>
        <p className={` font-bold  text-3xl max-md:text-lg `}>OrganiseIB</p>
      </div>
      <div className='rounded-md'>

        <Menulist isSelected={selected} getSelectedMenu={getmenuItem} name="All tasks" imageurl={<Image src={ima} width={25} height={25} alt='all' />} theme={theme} />
      </div>
      <div className=' rounded-md'>
        <Menulist isSelected={selected} getSelectedMenu={getmenuItem} name="Due Today" dueToday={dueToday} overDue={overDue} theme={theme} imageurl={<Image src={duetoday} width={25} height={25} alt='date' />} />
      </div>
      <div className=' rounded-md'>
        <Menulist isSelected={selected} getSelectedMenu={getmenuItem} name="Overdue" overDue={overDue} imageurl={<Image src={overdue} width={25} height={25} alt='date' />} theme={theme} />
      </div>
      <div className='relative'>{subjects.length === 0 && (<Loading />)}</div>
      <div onClick={() => { setOpenBooks(!openBooks) }} className={`ml-3  py-3 cursor-pointer  px-4 items-center  gap-4 shadow-custom w-[260px] flex flex-row justify-between  rounded-md  ${themes[theme].menuBtnBg} ${themes[theme].btnText}`}>
        <div className='text-lg  font-medium flex flex-row gap-4 pr-7'>
          <Image src={bookshelf} width={25} height={25} alt='sub' className={`${theme == 'black' && 'invert'}`} />
          <p> Subjects</p>
        </div>
        {/* <div>
          {openBooks && <Image src={up} width={18} height={18} alt='not' />}
          {!openBooks && <Image src={down} width={18} height={18} alt='not' />}

        </div> */}
      </div>
      {openBooks && subjects && subjects.length ? (
        subjects.map((sub, index) => (
          <div key={index} className='rounded-md ml-4'>
            <Menulist key={index} isSelected={selected} getSelectedMenu={getmenuItem} name={sub.name} imageurl={<Image src={subject} width={25} height={25} alt='sub' />} width={"244"} theme={theme} />
          </div>
        ))
      ) : ''}

      <Menulist isSelected={selected} getSelectedMenu={getmenuItem} name="Archived Tasks" imageurl={<Image src={archive} width={25} height={25} alt='arch' />} theme={theme} />
      {showReminder && <Menulist isSelected={selected} getSelectedMenu={getmenuItem} name="Notification" imageurl={<Image src={alarm} width={25} height={25} alt='alarm' />} notification={notification} theme={theme} />}
      {!showReminder && <Menulist isSelected={selected} getSelectedMenu={getmenuItem} name="Notification" imageurl={<Image src={alarm} width={25} height={25} alt='alarm' />} notification={notification} theme={theme} />}

      <Menulist isSelected={selected} getSelectedMenu={getmenuItem} name="Log out" imageurl={<Image src={logout} width={25} height={25} alt='logout' />} theme={theme} />

    </div>
  )
})
export default Menu
