import { useState, useEffect, useRef } from 'react';
import FileAttachment from '../attachement';
import cross from '../../public/icons/cross.svg'
import schedule from '../../public/icons/schedule.svg'
import DropDownMenu from '../dropDownMenu';
import Image from 'next/image';
import { themes } from '@/app/themes';
import { getAttachements } from '@/lib/actions/user.actions'
import Loading from '../Loading';

export default function ReminderDetails({theme, Open, task, onclose }) {


    const [selectedlevel, setselectedlevel] = useState('hard');
    const [selectedStatus, setSelectedStatus] = useState(null); // Initialize with a default status
    const [statuses, setstatuses] = useState([])

    const [selectedSubject, setselectedSubject] = useState(null);
    const [type, settype] = useState({});
    const [allNames, setAllNames] = useState([]);
    const [allBodies, setAllBodies] = useState([]);
    const [allAttachment, setAllAttachment] = useState([]);
    useEffect(() => {
        async function getAttachement() {
            getAttachements(task.taskId).then(res => {
                setAllAttachment(res);
            });
        }

        getAttachement();
    }, []);
    useEffect(() => {

        async function fetchPrograms() {
            try {

                if (task) {
                    setSelectedStatus({ statusId: task.sid, name: task.sname, color: task.scolor });
                    setselectedlevel({ priorityId: task.pid, name: task.pname, color: task.pcolor });
                    setselectedSubject({ subId: task.subId, name: task.subname });
                    settype({ typeId: task.tid, name: task.tname });

                }
            } catch (error) {
                console.error('Error fetching programs:', error);
            }
        }
        fetchPrograms();
    }, [task]);


    const statusColors = {
        'Pending': 'orange',
    };
    const [isLoading, setIsLoading] = useState(false);






    const [selectedDate, setSelectedDate] = useState(new Date());





    const dropdownRef = useRef(null);

    const closeDropdown = () => {
        setShowCalendar(false);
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


    if (isLoading) {
        return <Loading />
    }
    function setterFuncion(d) {

        setAllBodies(d);

    }
    return (
        <div>
            <div
                className={`fixed z-30  top-0 left-0 w-screen  right-0 h-screen    bg-opacity-30 bg-black transition-opacity ${Open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none '}`}>

                <div className={`  ${themes[theme].text} absolute lg:top-[4vh] lg:left-[20%] max-h-screen max-md:h-screen  max-lg:w-screen max-lg:h-[620px]  lg:w-[60%] lg:h-[620px]  rounded-lg shadow-md flex flex-row   max-md:flex-col overflow-y-auto `}>
                <div className={`w-[50%]  flex flex-col pt-5 px-5 gap-4 max-md:w-[100%] h-full  ${themes[theme].createLeft} `} >
                <span className='flex justify-between'>
                            <p className='cursor-pointer text-[rgba(34, 47, 67, 1)]'></p>

                            <div className='flex flex-row gap-3 pl-2 md:hidden'>

                                <div className={`${theme == 'black' && 'text-white'} relative group cursor-pointer`} onClick={() => { onclose(false) }}>
                                    X  
                                </div>
                            </div>

                        </span>
                        <div className="ml-4 mt-2">
                            <label htmlFor="taskName" className="font-semibold text-lg max-md:text-base">
                                Task Name
                            </label>
                            <input
                                type="text"
                                id="taskName"
                                required
                                className={`${theme === 'black' ? 'bg-[#4B4B4B] border-[#4B4B4B] border' : 'bg-white border border-white focus:border-yellow-500'} rounded mt-1 py-2 px-3 w-full  focus:border  outline-none`}
                                placeholder="Task name"
                                value={task.title}
                                readOnly
                            />
                        </div>
                        <div className="ml-4">
                            <label htmlFor="taskDesc" className="font-semibold text-lg max-md:text-base">
                                Description                        </label>
                            <textarea
                                type="text"
                                id="taskDesc"
                                readOnly
                                className={`${theme === 'black' ? 'bg-[#4B4B4B] border-[#4B4B4B] border' : 'bg-white border border-white focus:border-yellow-500'} mt-1   rounded flex flex-wrap items-start py-2  max-h-[150px] min-h-[150px]  px-3 w-full focus:border  outline-none`}
                                placeholder="Project description"
                                value={task.description}
                                style={{ resize: 'none' }}

                            />
                        </div>
                        <div className='h-[200px] overflow-y-auto p-4'>
                            <FileAttachment theme={theme} add={false} setAllBody={setterFuncion} setAllName={setAllNames} allAttachments={allAttachment} setAllAttachment={setAllAttachment} readOnly={"hello"} />
                        </div>
                    </div>
                    <div className={`${themes[theme].createRight} w-[50%] flex flex-col justify-between max-md:w-[100%] `}>
                        <div className='relative flex flex-col p-5 gap-8'>
                            <span className='flex justify-between max-md:hidden'>  <p className=' font-normal text-base'></p>
                                <div className='flex flex-row gap-3 pl-2'>

                                    <Image style={{ width: 'auto', height: '12px', marginTop: '4px' }} className={`${theme == 'black' && 'invert'} cursor-pointer`}  onClick={() => { onclose(false) }} src={cross} width={12} height={12} alt='cross'></Image>
                                </div>
                            </span>
                            <div className='md:ml-4'>
                                <DropDownMenu theme={theme} statusColors={""} heading={"Type"} selectedvalue={type} SetselectedValue={settype} statuses={statuses} />
                            </div>
                            {type.name === "Other" && (
                                <input
                                    type="text"
                                    id="taskType"
                                    required
                                    autoFocus
                                    className={`${theme === 'black' ? 'bg-[#4B4B4B] border-[#4B4B4B] border' : 'bg-white border border-white focus:border-yellow-500'} rounded ml-4 w-[73%] py-2 px-3 outline-none`}
                                    placeholder="Task Type"
                                    value={task.typeOther}
                                    readOnly
                                />
                            )}
                            <div className='md:ml-4'><DropDownMenu theme={theme} statusColors={statusColors} heading={"Status"} selectedvalue={selectedStatus} SetselectedValue={setSelectedStatus} statuses={statuses} /></div>

                            <div className='md:ml-4'><DropDownMenu theme={theme} statusColors={statusColors} heading={"Priority"} selectedvalue={selectedlevel} SetselectedValue={setselectedlevel} statuses={statuses} /></div>
                            <div className='md:ml-4'><DropDownMenu theme={theme} statusColors={""} heading={"Subject"} selectedvalue={selectedSubject} SetselectedValue={setselectedSubject} statuses={statuses} /></div>
                            <div className='flex flex-col'>
                                <div className='md:ml-4 flex flex-row justify-between relative'>
                                    <div className='b font-semibold text-[rgba(34, 47, 67, 1)] text-lg cursor-pointer max-md:text-base'>Due Date</div>
                                    <div className={` ${theme == 'black' ? 'bg-[#4B4B4B]' : 'bg-[#F6F6F6]'} px-3 py-1 ml-2 rounded max-w-fit  text-center flex flex-row gap-3 cursor-pointer`}>
                                        <Image style={{ width: 'auto', height: '80%', marginTop: '5px' }} className={`${theme == 'black' ? 'invert' : ''} pb-1`} src={schedule} width={15} height={15} alt='sch' />
                                        {(
                                            <p className='font- text-base'>
                                                {task.due_date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ',' + selectedDate.getFullYear()}

                                            </p>
                                        )}
                                    </div>

                                    <p className=' w-[8%] max-md:w-[4%]'></p>
                                </div>


                            </div>

                        </div>

                    </div>
                </div>

            </div>
        </div>
    );








    // return (
    //     <div className={`fixed z-30  top-0 left-0 w-screen  right-0 h-screen    bg-opacity-30 bg-black transition-opacity ${Open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none '}`}>
    //         <div className=" absolute top-[2vh] sm:left-[12%] p-3   w-1/2 h-[95vh] max-sm:w-screen   rounded-lg shadow-md flex flex-row  max-md:bg-rose-300 flex-col gap-7 overflow-y-auto bg-white">
    //             <span className='flex flex-row justify-between'>
    //                 <p>Task Details</p>
    //                 <span className=' cursor-pointer' onClick={()=>{onclose(false)}}>X</span>
    //             </span>
    //             <div className='flex flex-row justify-between bg-slate-200 p-3'>
    //                 <span className='whitespace-nowrap'>Title</span>
    //                 <span className='w-[70%]  break-words'>{task.title}</span>
    //             </div>
    //             <div className='flex flex-row justify-between bg-slate-200 p-3'>
    //                 <span className='flex-1' >Subject</span>
    //                 <span className='w-[70%]'>{task.subname}</span>

    //             </div>
    //             <div className='flex flex-row justify-between bg-slate-200 p-3'>
    //                 <span className='flex-1'>Priority</span>
    //                 <span className='w-[70%]'>{task.pname}</span>

    //             </div> 
    //             <div className='flex flex-row justify-between bg-slate-200 p-3'>
    //                 <span className='flex-1'>Status</span>
    //                 <span className='w-[70%]'>{task.sname}</span>
    //             </div>
    //             <div className='bg-slate-200 flex flex-row justify-between p-3 rounded'>
    //                 <span className='flex-1'> Due Date</span>
    //             <div className='text-base w-[70%]  px-2  text-black font-medium rounded-md '>
    //                     {task.due_date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ',' + task.due_date.getFullYear()}

    //             </div>
    //             </div>
    //         </div>
    //     </div>
    // )
}
