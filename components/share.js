import React, { useEffect, useRef } from 'react'
import Image from 'next/image';
import cross from '../public/icons/cross.svg';
import whatsapp from '../public/icons/whatsapp.svg';
import mail from '../public/icons/mail.svg';
import gmailIcon from '../public/icons/gmailIcon.svg';
import { useState } from 'react';
import warimage from '../public/icons/warning.svg'
import arrowimage from '../public/Arrow 1.svg';
import { themes } from '@/app/themes';
import { sendTask } from '@/lib/actions/user.actions';
export default function Share({theme, userId, Open, task, openShare, users }) {
    const [email, setEmail] = useState('');
    const [messageEmail, setmessageEmail] = useState("Enter a valid email address");
    const [isvalidemail, setvalidemail] = useState(true);


    function checkEmail() {
        if (email.length > 0) {
            const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
            setvalidemail(emailRegex.test(email));
        }
    }
    const handleEmailChange = (e) => {
        setmessageEmail("Enter a valid email address");
        setEmail(e.target.value);
        setvalidemail(true);
    };
    async function shareTOUsers() {
        checkEmail();
        if (isvalidemail) {

            const r = await sendTask(userId, email, task);
            if (r === "success") {
                openShare(-1);
            }
            else {
                setmessageEmail("this user does not exist ");
                setvalidemail(false);
            }
        }

    }

    const dropdownRef = useRef(null);

    const closeDropdown = () => {
        openShare(-1);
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
    function openGmail() {
        const subject = "Task " + task.title + " shared by " + task.uname;

        const mailtoLink = `mailto:?subject=${encodeURIComponent(subject)}&body=${"Title = " + task.title + "%0A" + "Description = " + task.description + "%0A" + "Due Date = " + task.due_date + "%0A" + "Status = " + task.sname
            + "%0A" + "Priority = " + task.pname}`;
        window.location.href = mailtoLink;
    }
    return (
        <div className={`fixed z-30  top-0 left-0 w-screen    right-0 h-screen flex justify-center items-center bg-opacity-60 bg-black transition-opacity ${Open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none '}`}>
            <div ref={dropdownRef} className=' absolute flex flex-col justify-around gap-4 w-[298px] max-h-3/4  p-7 text-black  bg-white rounded-lg'>
                <div className='flex flex-row justify-between'>
                    <h1 className=' font-semibold text-xl'>Share</h1>
                    <Image onClick={() => { openShare(-1) }} className=' cursor-pointer' src={cross} width={15} height={15} alt='close' />
                </div>
                <div className='flex flex-row gap-10 '>
                    <a href={`https://wa.me/?text=${"Title = " + task.title + "%0A" + "Description = " + task.description + "%0A" + "Due Date = " + task.due_date + "%0A" + "Status = " + task.sname
                        + "%0A" + "Priority = " + task.pname}`} target='_blank'>
                        <Image style={{ width: 'auto', height: '100%' }} className='cursor-pointer' src={whatsapp} width={51} height={68} alt='whatsapp' />
                    </a>
                    <div className='relative cursor-pointer' onClick={openGmail}>
                        <Image style={{ width: 'auto', height: 'auto' }} src={mail} width={51} height={68} alt='mail' />
                        <div className='absolute top-[20%] left-[30%]'>
                            <Image style={{ width: 'auto', height: '100%' }} src={gmailIcon} width={25} height={25} alt='mail' />
                        </div>
                    </div>
                </div>

                <div className=' mt-5'>
                    <input
                        type="email"
                        label='email'
                        placeholder='name@email.com'
                        value={email}
                        autoFocus
                        
                        onChange={handleEmailChange}
                        className=" border mb-3 focus:border-yellow-500 border-yellow-500 w-full p-2 rounded-md text-sm font-normal"
                    />
                    {!isvalidemail && <div className='flex mb-3'>
                        <Image style={{ width: 'auto', height: '80%', marginTop: '2px' }} src={warimage} width={20} height={20} alt='warning' className=' text-white max-md:hidden'></Image>
                        <p className='pl-1 text-red-700 '>{messageEmail}</p>
                    </div>}                    {/* <div className={`${userShare ? '  h-[80%] overflow-y-auto' : ''}`}>
                        {userShare && <UserList onUserSelect={handleUserSelect} userId={userId} users={users} />}
                    </div> */}
                </div>
                {email.length > 0 && <div onClick={shareTOUsers}
                    className={`${themes[theme].buttonBg} mt-6 flex flex-row items-center justify-between w-full  rounded-md cursor-pointer`}>
                    <div
                        className="text-white text-center py-2 flex-grow text-lg font-semibold">
                        Share
                    </div>
                    <div className="px-4">
                        <Image src={arrowimage} width={20} height={0} alt='-->'></Image>
                    </div>
                </div>}

            </div>
        </div>

    )
}
