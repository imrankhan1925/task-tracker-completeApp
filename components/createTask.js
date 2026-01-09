
import { useState, useEffect, useRef } from 'react';
import FileAttachment from './attachement';
import cross from '../public/icons/cross.svg'
import schedule from '../public/icons/schedule.svg'
import Calendar from './callendar';
import DropDownMenu from './dropDownMenu';
import Image from 'next/image';
import warimage from '../public/icons/warning.svg'
import { themes } from '@/app/themes';
import { allSubjectsOfUser, allStatus, insertTask, insertAttachement } from '@/lib/actions/user.actions'
import Loading from './Loading';
const CreateTask = ({ userId, Open, onClose, onSubmit, allData, theme }) => {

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
    const [allNames, setAllNames] = useState([]);
    const [allBodies, setAllBodies] = useState([]);
    const [uploadFile, setUploadFile] = useState(false);
    useEffect(() => {

        async function fetchPrograms() {
            try {
                //("hi iam in create task 44", allData);
                const allsubjects = allData.allsubject;
                setstatuses(allData.allstatus);
                //  console.log("all status are ",allData.allstatus,allData);

                setSelectedStatus(statuses[0]);
                //  console.log("all status are ",selectedStatus);
                setlevels(allData.allpriorities);
                setselectedlevel(levels[0])
                setalltypes(allData.alltypes);
                settype(allData.alltypes[0]);
                //const allstatus = await allStatus();
                //  //("status received are ",allstatus);
                setSubjects(allsubjects);
                setselectedSubject(allsubjects[0])


            } catch (error) {
                console.error('Error fetching programs:', error);
            }
        }
        fetchPrograms();
    }, []);
    const statusColors = {
        'Pending': 'orange',
    };
    const [isLoading, setIsLoading] = useState(false);
    const [message, setmessage] = useState('');

    async function addData() {
        var urls = [];
        //("iam in add data function so ",allNames,allBodies)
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
            //(newBlob);
            setUploadFile(true);
        }
        // setAllBodies(urls);
        //setUploadFile(false);
        //("all bodies are seeted",urls);
        return urls;
    }
    const [id, setId] = useState(null);
    const addTask = async (e) => {
        console.log(selectedStatus);
        e.preventDefault();
        let m = "";
        if (taskname === '') {
            m += "task name ";
        }

        /*if (taskdescription === "") {
            m += " task description";
        }*/
        if (type.name === "Other" && taskType === "") {
            m += " task type";
        }
        else if (type.name !== "Other") {
            setTaskType(" ");
        }
        if (m != "") {
            m += " can't be empty ";
            setmessage(m);
        }

        else {
            if (allNames.length > 0) {
                setUploadFile(true);
            }


            let task = await insertTask(taskname, taskdescription, Date.now(), 1, type.typeId, taskType, selectedlevel.priorityId, selectedDate, selectedSubject.subId, userId);

            const urls = await addData();
            setIsLoading(true);


            if (task != null) {
                if (allNames.length > 0) {

                    let attach = await insertAttachement(task, allNames, urls);
                }
                //("attachement is inserted ",attach);
                setIsLoading(false);

                onSubmit();
            }
            else {
                //("id is null ",task)
            }

        }
    }


    const handleTaskNameChange = (e) => {
        setTaskName(e.target.value);
        setmessage('');
    };
    const handleTaskDescChange = (e) => {
        setTaskDescription(e.target.value);
        setmessage('');
    };
    const handleTaskTypeChange = (e) => {
        setTaskType(e.target.value);
        setmessage('');
    };
    const [selectedDate, setSelectedDate] = useState(new Date());
    var [showCalendar, setShowCalendar] = useState(false);

    const handleButtonClick = () => {
        setShowCalendar(!showCalendar);
    };

    // const handleDateChange = (date) => {
    //     setSelectedDate(date);
    //     setShowCalendar(false);
    // };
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
    };

    const dropdownRef = useRef(null);
    const createAccountRef = useRef(null);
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

    function closeCreate() {
        onClose();
    }

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (createAccountRef.current && !createAccountRef.current.contains(event.target)) {
                closeCreate();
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
    return (
        <div>
            <div
                className={`fixed z-30  top-0 left-0 w-screen  right-0 h-screen min-h-fit overflow-y-auto    bg-opacity-30 bg-black transition-opacity ${Open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none '}`}>
                <div ref={createAccountRef} className={`${themes[theme].text} absolute trans top-[50%] left-[50%] max-h-screen max-md:h-screen  max-lg:w-screen max-lg:h-[580px]  lg:w-[60%] lg:h-[580px]  rounded-lg shadow-md flex flex-row   max-md:flex-col overflow-y-auto`}>
                    <div className={`w-[50%]  flex flex-col pt-5 px-5 gap-4 max-md:w-[100%] h-full ${themes[theme].createLeft} `}>
                        <p className='cursor-pointer '>Create a task</p>
                        <div className="md:ml-4 mt-1">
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
                        <div className="md:ml-4">
                            <label htmlFor="taskDesc" className="font-semibold text-lg max-md:text-base">
                                Description                        </label>
                            <textarea
                                type="text"
                                id="taskDesc"
                                required
                                className={`${theme === 'black' ? 'bg-[#4B4B4B] border-[#4B4B4B] border' : 'bg-white border border-white focus:border-yellow-500'} mt-1   rounded flex flex-wrap items-start py-2  max-h-[150px] min-h-[150px]  px-3 w-full focus:border  outline-none`}
                                placeholder="Project description"
                                value={taskdescription}
                                style={{ resize: 'none' }}

                                onChange={handleTaskDescChange}
                            />
                        </div>
                        <div className='h-[210px] overflow-y-auto md:ml-4'>
                            {!uploadFile && <FileAttachment theme={theme} setAllBody={setAllBodies} setAllName={setAllNames} add={uploadFile} />}
                            {uploadFile && <div className=' text-lg font-medium text-red-400'>Files uploading...</div>}
                        </div>
                    </div>
                    <div className={`${themes[theme].createRight} w-[50%] flex flex-col justify-between max-md:w-[100%] `}>
                        <div className=' relative flex flex-col p-5 pl-7 gap-8'>
                            <p className=' font-normal text-base'>Attributes</p>
                            <div className='md:ml-4'>
                                <DropDownMenu theme={theme} statusColors={""} heading={"Type"} selectedvalue={type} SetselectedValue={settype} statuses={alltypes} />
                            </div>
                            {/* <div><DropDownMenu statusColors={statusColors} heading={"Status"} selectedvalue={selectedStatus} SetselectedValue={setSelectedStatus} statuses={statuses} /></div> */}
                            {type.name === "Other" && (
                                <input
                                    type="text"
                                    id="taskType"
                                    required
                                    autoFocus
                                    className={`${theme === 'black' ? 'bg-[#4B4B4B] border-[#4B4B4B] border' : 'bg-white border border-white focus:border-yellow-500'} rounded ml-4 w-[73%] py-2 px-3 outline-none`}
                                    placeholder="Task Type"
                                    value={taskType}
                                    onChange={handleTaskTypeChange}
                                />
                            )}

                            <div className='md:ml-4'><DropDownMenu theme={theme} statusColors={statusColors} heading={"Priority"} selectedvalue={selectedlevel} SetselectedValue={setselectedlevel} statuses={levels} /></div>
                            <div className='md:ml-4'><DropDownMenu theme={theme} statusColors={""} heading={"Subject"} selectedvalue={selectedSubject} SetselectedValue={setselectedSubject} statuses={subjects} /></div>
                            <div className=' flex flex-col'>
                                <div className='md:ml-4 flex flex-row justify-between items-center relative'>
                                    <div onClick={handleButtonClick} className='b font-semibold text-[rgba(34, 47, 67, 1)] text-lg cursor-pointer max-md:text-base'>Due Date</div>
                                    <div onClick={handleButtonClick} className={` ${theme == 'black' ? 'bg-[#4B4B4B]' : 'bg-[#F6F6F6]'} px-3 py-1 ml-2 rounded max-w-fit  text-center flex flex-row gap-3 cursor-pointer`}>
                                        <Image  className={`${theme == 'black' ? 'invert' : ''} pb-1`} src={schedule} width={20} height={20} alt='schedule' />

                                        {selectedDate && (
                                            <p className={`  font- text-base`}>
                                                {selectedDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ',' + selectedDate.getFullYear()}

                                            </p>
                                        )}
                                    </div>

                                    <p className=' w-[8%] max-md:w-[4%]'></p>
                                </div>
                                {/* <div className='w-[90%] text-red-500 font-semibold max-md:text-base'>{message}</div> */}
                                {showCalendar && (
                                    <div ref={dropdownRef} className="absolute text-black left-0 top-[12%] z-[100] w-[75%] max-md:w-[280px] flex justify-center items-center">
                                        <Calendar theme={theme} selectedDate={selectedDate} setSelectedDate={handleDateChange} />
                                    </div>
                                )}
                            </div>
                            <div className={` ${message.length > 1 ? '' : 'hidden'} gap-1 text-red-500 font-medium flex flex-row`}>
                                <Image style={{ width: 'auto', height: '80%', marginTop: '2px' }} src={warimage} width={20} height={20} alt='warn'></Image>

                                {message}
                            </div>
                        </div>
                        <div className='flex flex-row justify-around mb-9 p-4 flex-wrap gap-3 max-md:flex-col max-md:items-center max-md:gap-6 '>
                            {!uploadFile && <button type='submit' onClick={addTask} className={` ${themes[theme].buttonBg} px-7 py-1  rounded-md text-white font-semibold text-lg hover:bg-black max-md:w-[50%] max-md:py-2 max-sm:text-sm `}>Add task</button>}
                            {!uploadFile && <div onClick={onClose} className={`  cursor-pointer text-center px-7 py-1  rounded-md text-black border bg-white font-semibold text-lg hover:bg-slate-50 max-md:w-[50%] max-md:py-2 max-sm:text-sm`}>Cancel</div>}
                            {uploadFile && <Loading />}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default CreateTask;

