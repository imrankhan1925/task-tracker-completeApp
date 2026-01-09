import { useState, useEffect, useRef } from 'react';
import FileAttachment from './attachement';
import cross from '../public/icons/cross.svg'
import schedule from '../public/icons/schedule.svg'
import Calendar from './callendar';
import DropDownMenu from './dropDownMenu';
import Image from 'next/image';
import notImage from '@/public/icons/alarm.svg'
import share from '@/public/icons/share.svg'
import warimage from '../public/icons/warning.svg'
import { themes } from '@/app/themes';
import { allSubjectsOfUser, allStatus, updateTask, getAttachements, insertAttachement } from '@/lib/actions/user.actions'
import Loading from './Loading';

const TaskDetail = ({ theme, userId, Open, onClose, onSubmit, task, openShare, openNotification, allData }) => {

    const [taskname, setTaskName] = useState('');
    const [taskdescription, setTaskDescription] = useState('');
    const [taskType, setTaskType] = useState('');

    const [selectedlevel, setselectedlevel] = useState('hard');
    const [levels, setlevels] = useState([])
    const [selectedStatus, setSelectedStatus] = useState(null); // Initialize with a default status
    const [statuses, setstatuses] = useState([])

    const [selectedSubject, setselectedSubject] = useState(null);
    const [subjects, setSubjects] = useState([])
    const [type, settype] = useState({});
    const [alltypes, setalltypes] = useState([]);
    const [saveTask, setSaveTask] = useState(false);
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

                setSubjects(allData.allsubject);
                setstatuses(allData.allstatus);
                console.log(allData.allstatus);
                if (task) {
                    setSelectedStatus({ statusId: task.sid, name: task.sname, color: task.scolor });
                    setlevels(allData.allpriorities);
                    setselectedlevel({ priorityId: task.pid, name: task.pname, color: task.pcolor });
                    setselectedSubject({ subId: task.subId, name: task.subname });
                    setalltypes(allData.alltypes);
                    settype({ typeId: task.tid, name: task.tname });
                    setTaskName(task.title);
                    setTaskDescription(task.description);
                    setSelectedDate(task.due_date);
                    setTaskType(task.typeOther);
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
    const [message, setmessage] = useState('');

    async function addData() {
        var urls = [];
        for (var i = 0; i < allNames.length; i++) {

            const response = await fetch(
                `/api2/avater/upload?filename=${allNames[i]}`,
                {
                    method: 'POST',
                    body: allBodies[i],
                },
            );
            const newBlob = (await response.json());
            urls.push(newBlob);

        }
        setAllBodies(urls);

        return urls;
    }

    const addTask = async (e) => {
        e.preventDefault();
        let m = "";
        if (taskname === '') {
            m += "task name ";
        }
        // if (taskdescription === "") {
        //     m += "task description";
        // }
        if (type.name === "Other" && taskType === "") {
            m += " task type";
        }
        else if (type.name !== "Other") {
            setTaskType(" ");
            // alert("set empty");
        }

        if (m != "") {
            m += " can't be empty ";
            setmessage(m);
        }
        else {
            setIsLoading(true);

            const options = {
                year: 'numeric',
                month: 'long',
                day: 'numeric',

                timeZone: 'Asia/Kolkata'
            };

            const formattedDate = selectedDate.toLocaleString('en-GB', options);
            //("date after formatiing i ", formattedDate);
            if (type.name != "Other") {
                setTaskType("");
            }
            let task2 = await updateTask(formattedDate, taskname, taskdescription, taskType, Date.now(), selectedStatus.statusId, type.typeId, selectedlevel.priorityId, selectedDate, selectedSubject.subId, userId, task.taskId);
            //("task updated is ", task2);
            // setIsLoading(false);
            const urls = await addData();
            setIsLoading(true);


            if (task.taskId != null) {
                let attach = await insertAttachement(task.taskId, allNames, urls);
                //("attachement is inserted ", attach);
                setIsLoading(false);
                onSubmit();
            }
            else {
                //("id is null ", task)
                setIsLoading(false);
                onSubmit();
            }
        }
    }



    const handleTaskNameChange = (e) => {
        setTaskName(e.target.value);
        setSaveTask(true);
        setmessage('');
    };

    const handleTaskDescChange = (e) => {
        setTaskDescription(e.target.value);
        setSaveTask(true);
        setmessage('');

    };
    const handleTaskTypeChange = (e) => {
        setTaskType(e.target.value);
        setSaveTask(true);

        setmessage('');
    };
    const [selectedDate, setSelectedDate] = useState(new Date());
    var [showCalendar, setShowCalendar] = useState(false);

    const handleButtonClick = () => {
        if (showCalendar) {
            setShowCalendar(false);
        } else {
            setShowCalendar(true);
        }

    };


    const handleDateChange = (date) => {
        // Get the current date
        const currentDate = new Date();

        // If the selected date is before the current date, set it to the current date
        if (date < currentDate) {
            date = currentDate;
        }

        // Update the state with the selected date
        setSelectedDate(date);
        //setShowCalendar(false);
        setSaveTask(true);
    };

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
    //const createAccountRef = useRef(null);

    function closeCreate() {
        onClose();
    }

    if (isLoading) {
        return <Loading />
    }
    function setterFuncion(d) {

        setAllBodies(d);
        if (d.length > 0) {
            setSaveTask(true);
        }
    }
    return (
        <div>
            <div
                className={`fixed z-30  top-0 left-0 w-screen  right-0 h-screen    bg-opacity-30 bg-black transition-opacity ${Open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none '}`}>

                <div className={` ${themes[theme].text}  absolute lg:top-[4vh] lg:left-[20%] max-h-screen max-md:h-screen  max-lg:w-screen max-lg:h-[620px]  lg:w-[60%] lg:h-[620px]  rounded-lg shadow-md flex flex-row   max-md:flex-col overflow-y-auto`}>
                    <div className={`w-[50%]  flex flex-col pt-5 px-5 gap-4 max-md:w-[100%] h-full  ${themes[theme].createLeft} `} >
                        <span className='flex justify-between'>
                            <p className='cursor-pointer text-[rgba(34, 47, 67, 1)]'></p>

                            <div className='flex flex-row gap-3 pl-2 md:hidden'>
                                <div className="relative group">
                                    <Image onClick={() => { openNotification(task) }} className={`${theme == 'black' && 'invert'} cursor-pointer`} src={notImage} width={22} height={22} alt='notification'></Image>
                                </div>
                                <div onClick={() => { openShare(task.taskId) }} className={`${theme == 'black' && 'invert'} relative cursor-pointer`}>
                                    <Image src={share} width={22} height={22} alt='share'></Image>
                                </div>
                                <div className={`${theme == 'black' && 'text-white'} relative group cursor-pointer`} onClick={closeCreate}>
                                    X  {/* <Image style={{width:'auto', height:'auto'}} className='cursor-pointer' src={cross} width={12} height={12} alt='cross'></Image> */}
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
                                value={taskname}
                                onChange={handleTaskNameChange}
                            />
                        </div>
                        <div className="ml-4">
                            <label htmlFor="taskDesc" className="font-semibold text-lg max-md:text-base">
                                Description                        </label>
                            <textarea
                                type="text"
                                id="taskDesc"

                                className={`${theme === 'black' ? 'bg-[#4B4B4B] border-[#4B4B4B] border' : 'bg-white border border-white focus:border-yellow-500'} mt-1   rounded flex flex-wrap items-start py-2  max-h-[150px] min-h-[150px]  px-3 w-full focus:border  outline-none`}
                                placeholder="Project description"
                                value={taskdescription}
                                style={{ resize: 'none' }}

                                onChange={handleTaskDescChange}
                            />
                        </div>
                        <div className='h-[200px] overflow-y-auto p-4'>
                            <FileAttachment theme={theme} add={false} setAllBody={setterFuncion} setAllName={setAllNames} allAttachments={allAttachment} setAllAttachment={setAllAttachment} />
                        </div>
                    </div>
                    <div className={`${themes[theme].createRight} w-[50%] flex flex-col justify-between max-md:w-[100%] `}>
                        <div className='relative flex flex-col p-5 gap-8'>
                            <span className='flex justify-between max-md:hidden'>  <p className=' font-normal text-base'></p>
                                <div className='flex flex-row gap-3 pl-2'>
                                    <Image onClick={() => { openNotification(task) }} className={`${theme == 'black' && 'invert'} cursor-pointer`} src={notImage} width={22} height={22} alt='notification'></Image>
                                    <Image onClick={() => { openShare(task.taskId) }} className={`${theme == 'black' && 'invert'} cursor-pointer`} src={share} width={22} height={22} alt='share'></Image>
                                    <Image style={{ width: 'auto', height: '12px', marginTop: '4px' }} className={`${theme == 'black' && 'invert'} cursor-pointer`} onClick={onClose} src={cross} width={12} height={12} alt='cross'></Image>
                                </div>
                            </span>
                            <div className='md:ml-4'>
                                <DropDownMenu theme={theme} statusColors={""} heading={"Type"} selectedvalue={type} SetselectedValue={settype} statuses={alltypes} setSaveTask={setSaveTask} />
                            </div>
                            {type.name === "Other" && (
                                <input
                                    type="text"
                                    id="taskType"
                                    required

                                    className={`${theme === 'black' ? 'bg-[#4B4B4B] border-[#4B4B4B] border' : 'bg-white border border-white focus:border-yellow-500'} rounded ml-4 w-[73%] py-2 px-3 outline-none`}
                                    placeholder="Task Type"
                                    value={taskType}
                                    onChange={handleTaskTypeChange}
                                />
                            )}
                            <div className='md:ml-4'><DropDownMenu theme={theme} statusColors={statusColors} heading={"Status"} selectedvalue={selectedStatus} SetselectedValue={setSelectedStatus} statuses={statuses} setSaveTask={setSaveTask} /></div>

                            <div className='md:ml-4'><DropDownMenu theme={theme} statusColors={statusColors} heading={"Priority"} selectedvalue={selectedlevel} SetselectedValue={setselectedlevel} statuses={levels} setSaveTask={setSaveTask} /></div>
                            <div className='md:ml-4'><DropDownMenu theme={theme} statusColors={""} heading={"Subject"} selectedvalue={selectedSubject} SetselectedValue={setselectedSubject} statuses={subjects} setSaveTask={setSaveTask} /></div>
                            <div className='flex flex-col'>
                                <div className='md:ml-4 flex flex-row justify-between relative'>
                                    <div onClick={handleButtonClick} className='b font-semibold text-[rgba(34, 47, 67, 1)] text-lg cursor-pointer max-md:text-base'>Due Date</div>
                                    <div onClick={handleButtonClick} className={` ${theme == 'black' ? 'bg-[#4B4B4B]' : 'bg-[#F6F6F6]'} px-3 py-1 ml-2 rounded max-w-fit  text-center flex flex-row gap-3 cursor-pointer`}>
                                        <Image className={`${theme == 'black' ? 'invert' : ''} pb-1`} src={schedule} width={20} height={20} alt='schedule' />

                                        {selectedDate && (
                                            <p className='font- text-base'>
                                                {selectedDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ',' + selectedDate.getFullYear()}

                                            </p>
                                        )}
                                    </div>

                                    <p className=' w-[8%] max-md:w-[4%]'></p>
                                </div>
                                {/* <div className='w-[90%] text-red-500 font-semibold max-md:text-base'>{message}</div> */}

                                {showCalendar && (
                                    <div ref={dropdownRef} className="absolute left-0 text-black top-[12%] z-[100] w-[75%] max-md:w-[280px] flex justify-center items-center">
                                        <Calendar theme={theme} selectedDate={selectedDate} setSelectedDate={handleDateChange} />
                                    </div>
                                )}
                            </div>
                            <div className={` ${message.length > 1 ? '' : 'hidden'} gap-1 text-red-500 font-medium flex flex-row`}>
                                <Image src={warimage} width={20} height={20} alt='warn'></Image>

                                {message}
                            </div>
                        </div>
                        <div className='ml-4 flex flex-row  mb-9 p-4 flex-wrap gap-3 max-md:flex-col max-md:items-center max-md:gap-6 '>
                            {saveTask && <button type='submit' onClick={addTask} className={`${themes[theme].buttonBg} text-white px-7 py-1 rounded-md font-semibold text-lg hover:bg-black max-md:w-[50%] max-md:py-2 max-sm:text-sm`}>Save task</button>}

                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default TaskDetail;

