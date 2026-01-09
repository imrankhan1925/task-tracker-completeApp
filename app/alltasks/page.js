"use client";
import { useEffect, useState } from 'react';
import Menu from '@/components/menu'
import TaskGrid from '@/components/taskGrid'
import TaskList from '@/components/taskList'
import CreateNewTaskHead from '@/components/createNewTaskHead'
import Sorting from '@/components/sorting'
import { destroyCookie, parseCookies, setCookie } from 'nookies';
import CreateTask from '@/components/createTask';
import Navigation from '@/components/navigation';
import { getNotification, allUser, allTasksOfUser, allStatusPriority, getProfile, allStatus, allSubjectsOfUser } from '@/lib/actions/user.actions';
import TaskDetail from '@/components/taskDetails';
import Share from '@/components/share';
import Reminder from '@/components/Notifications/reminder';
import ReminderSetDays from '@/components/reminderDaysSet';
import { useRouter } from 'next/navigation';
import Loading from '@/components/Loading';
import { themes } from '../themes';
export default function page() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const openForm = () => {

    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
  };

  function handleFormSubmit() {
    closeForm();
    gettasks();
  };
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const openDetail = (task) => {
    //("hi iam in open details here is task", task);
    setIsDetailOpen(true);
    setSelectedTask(task);
  };

  const closeDetail = () => {
    setIsDetailOpen(false);
  };

  function handleDetailUpdate() {
    closeDetail();
    gettasks();
  };

  const cookies = parseCookies();
  const userId = cookies.userId;
  const username = cookies.username;
  const [uname, setName] = useState("");
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const [tasks, settasks] = useState([]);
  const [gridview, setgridview] = useState(true);
  const [selectedpriority, setselectedpriority] = useState({ name: 'Sort by Priority', color: '#F6F6F6' });
  const [allpriorities, setallpriorities] = useState([]);
  const [selectedstatus, setselectedstatus] = useState({ name: 'Filter by Status', color: '#F6F6F6' });
  const [selectedDate, setselectedDate] = useState(null);

  const [allstatus, setallstatus] = useState([]);
  const [alltasks, setalltasks] = useState([]);
  const [selectedAllTasks, setSelectedAllTasks] = useState([]);
  const [selectedTaskForDetail, setSelectedTask] = useState(null);
  const [isShare, setIsShare] = useState(false);
  const [sharedTask, setSharedTask] = useState(null);
  const [isReminder, setIsReminder] = useState(false);
  const [showReminder, setShowReminder] = useState(false);
  const [notifiedTask, setnotifiedTask] = useState('')
  const [dataToCreateTask, setDataToCreateTask] = useState({});
  const [users, setUsers] = useState([]);
  const [selectedMenu, setselectedMenu] = useState('All tasks');
  const [isComplete, setIsComplete] = useState(false);
  const [totalDueToday, setTotalDueToday] = useState(null);
  const [totalOverDue, setTotalOverDue] = useState(null);
  const [theme, setTheme] = useState('yellow');
  const [isDyslexiaMode, setIsDyslexiaMode] = useState(false);


  function openShare(flag) {
    if (flag === -1) {
      setIsShare(false);
    }
    else {
      setIsShare(true);
      setSharedTask(flag);
    }
  }
  function openNotification(flag) {
    if (flag === -1) {
      setShowReminder(false);
    }
    else {
      setShowReminder(true);
      setnotifiedTask(flag);
    }
  }
  function openMenu(flag) {
    setIsOpenMenu(flag);
  }
  const route = useRouter();

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      if (userId != undefined && username != undefined) {
        setName(username);
        const profile = cookies.profile;
        if (profile === undefined || profile === 'pending') {
          route.push('/choosesubjects');
        } else {
          let statuspriority = await allStatus(userId);
          let allsubjects = await allSubjectsOfUser(userId);

          setallpriorities([{ name: 'High to Low', color: 'orange' }, { name: 'Low to High', color: 'green' }]);
          setallstatus([{ name: 'All status', color: 'black' }]);
          // setallpriorities(prev => ([...prev, ...statuspriority.allpriorities]));
          setallstatus(prev => ([...prev, ...statuspriority.allstatus]))
          setDataToCreateTask({ allstatus: statuspriority.allstatus, allpriorities: statuspriority.allpriorities, alltypes: statuspriority.alltypes, allsubject: allsubjects });

        }
      } else {

        route.push('/signin');
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (dataToCreateTask != null && dataToCreateTask.allstatus) {
      setIsLoading(false);
    }
  }, [dataToCreateTask])

  const [v, setv] = useState('init');

  useEffect(() => {
    gettasks();
  }, []);
  //const [redDot, setRedDot] = useState(false);
  useEffect(() => {
    getNotiFied(false);
  }, []);
  async function getNotiFied(flag) {
    try {
      const data = await getNotification(userId);
      // setRedDot(data);
      //("notification is received is ",data);
      destroyCookie(null, 'Notification');
      //("notification received is",data);
      setCookie(null, 'Notification', data, {
        maxAge: 30 * 24 * 60 * 60, // Cookie will expire in 30 days
        path: '/', // Cookie is available on all paths
      });
      // //(data);
    } catch {
      //("error");
    }
  }
  function countDueTodayOrOverDue(allTasks) {
    const currentDate = new Date();
    let dueTodayCount = 0;
    let overdueCount = 0;

    allTasks.forEach(task => {
      const dueDate = new Date(task.due_date);

      if (
        dueDate.getDate() === currentDate.getDate() &&
        dueDate.getMonth() === currentDate.getMonth() &&
        dueDate.getFullYear() === currentDate.getFullYear()
      ) {
        dueTodayCount++;
      } else if (dueDate < currentDate && task.sid != 3) {
        overdueCount++;
      }
    });
    setTotalDueToday(dueTodayCount);
    setTotalOverDue(overdueCount);
    // alert(overdueCount);
  }

  async function gettasks(sharewithme = false) {

    let task2 = await allTasksOfUser(userId);
    const name = selectedMenu;
    setselectedpriority({ name: 'Sort by Priority', color: '#F6F6F6' });
    setselectedstatus({ name: 'Filter by Status', color: '#F6F6F6' });
    countDueTodayOrOverDue(task2);
    if (name === 'All tasks' || name === 'Notification') {
      setSelectedAllTasks(task2);
      settasks(task2);
    }
    else if (name === 'Due Today') {
      const currentDate = new Date();
      const tasksDueToday = task2.filter(task => {
        const dueDate = new Date(task.due_date);
        return dueDate.getDate() === currentDate.getDate() &&
          dueDate.getMonth() === currentDate.getMonth() &&
          dueDate.getFullYear() === currentDate.getFullYear();
      });
      settasks(tasksDueToday);
      setSelectedAllTasks(tasksDueToday);
    }
    else if (name === 'Archived Tasks') {
      settasks([]);
      const completedTasks = task2.filter(task => task.sid == 3);
      settasks(completedTasks);
      setSelectedAllTasks(completedTasks);

    } else if (name === 'Overdue') {
      const currentDate = new Date();
      const overdueTasks = task2.filter(task => new Date(task.due_date) < currentDate);
      settasks(overdueTasks);
      setSelectedAllTasks(overdueTasks);
    }

    else {
      const filteredTasks = task2.filter(task => {
        const matchPriority = (name === task.subname);
        return matchPriority;
      });
      settasks(filteredTasks);
      setSelectedAllTasks(filteredTasks);

    }
    setalltasks(task2);
    // setIsLoading(false);
  }



  useEffect(() => {

    // console.log("before status", selectedAllTasks);
    // Filter tasks based on status
    const filteredTasks = selectedAllTasks.filter(task => {
      const matchStatus =
        selectedstatus.name === 'Filter by Status' ||
        selectedstatus.name === 'All status' ||
        task.sname === selectedstatus.name;
      return matchStatus;
    });
    let sortedTasks = [...filteredTasks]; // Create a new array to avoid mutating state directly.

    if (selectedDate === 'Due Soon First') {
      // Sort by due date from nearest to farthest
      sortedTasks.sort((a, b) => new Date(a.due_date) - new Date(b.due_date));
    } else if (selectedDate === 'Due Later First') {
      // Sort by due date from farthest to nearest
      sortedTasks.sort((a, b) => new Date(b.due_date) - new Date(a.due_date));
    }

    const sortedTasks2 = sortedTasks.slice().sort((a, b) => {
      const priorityOrder = { Low: 0, Medium: 1, High: 2 };

      if (selectedpriority.name === 'Low to High') {
        return priorityOrder[a.pname] - priorityOrder[b.pname];
      } else if (selectedpriority.name === 'High to Low') {
        return priorityOrder[b.pname] - priorityOrder[a.pname];
      }
      // Default sorting if selectedpriority is neither 'Low to High' nor 'High to Low'
      return 0;
    });


    // console.log(sortedTasks,selectedpriority);
    //console.log("in selected priority");
    // Update the state with sorted and filtered tasks
    settasks(sortedTasks2);

    //setv("Filter by due grid view" + selectedstatus.name, gridview);
  }, [selectedstatus, gridview, selectedAllTasks]);


  function setview(view) {
    setgridview(view);
  }

  useEffect(() => {
    if (selectedpriority.name != "Sort by Priority") {
      var filteredTasks = [...tasks];
      const sortedTasks = filteredTasks.slice().sort((a, b) => {
        const priorityOrder = { Low: 0, Medium: 1, High: 2 };

        if (selectedpriority.name === 'Low to High') {
          return priorityOrder[a.pname] - priorityOrder[b.pname];
        } else if (selectedpriority.name === 'High to Low') {
          return priorityOrder[b.pname] - priorityOrder[a.pname];
        }
        // Default sorting if selectedpriority is neither 'Low to High' nor 'High to Low'
        return 0;
      });

      settasks(sortedTasks);
    }
  }, [selectedpriority])

  function sortByDueDate(sortPreference) {


    let sortedTasks = [...tasks]; // Create a new array to avoid mutating state directly.

    if (sortPreference === 'Due Soon First') {
      // Sort by due date from nearest to farthest
      sortedTasks.sort((a, b) => new Date(a.due_date) - new Date(b.due_date));
    } else if (sortPreference === 'Due Later First') {
      // Sort by due date from farthest to nearest
      sortedTasks.sort((a, b) => new Date(b.due_date) - new Date(a.due_date));
    }
    // console.log("sorted preference = ", sortPreference, sortedTasks);
    settasks(sortedTasks);
    setselectedpriority({ name: 'Sort by Priority', color: '#F6F6F6' });
    setselectedDate(sortPreference);
  }

  function getmenu(name) {
    setselectedpriority({ name: 'Sort by Priority', color: '#F6F6F6' });
    setselectedstatus({ name: 'Filter by Status', color: '#F6F6F6' });
    setIsComplete(false);
    setselectedMenu(name);
    openMenu(false);
    setIsReminder(false);
    // //("menu is selected ", selectedMenu, name);
    if (name === 'All tasks') {
      setSelectedAllTasks(alltasks);
      settasks(alltasks);
    }
    else if (name === 'Due Today') {
      const currentDate = new Date();
      const tasksDueToday = alltasks.filter(task => {
        const dueDate = new Date(task.due_date);

        return dueDate.getDate() === currentDate.getDate() &&
          dueDate.getMonth() === currentDate.getMonth() &&
          dueDate.getFullYear() === currentDate.getFullYear();
      });
      settasks(tasksDueToday);
      setSelectedAllTasks(tasksDueToday);
    }
    else if (name === 'Archived Tasks') {
      setIsComplete(true);
      settasks([]);
      const completedTasks = alltasks.filter(task => task.sname.toLowerCase() === 'complete');
      settasks(completedTasks);
      setSelectedAllTasks(completedTasks);
      //("now i am in arciende d", alltasks);

    }
    else if (name === 'Notification') {
      setIsReminder(true);

    }
    else if (name === 'Log out') {

      destroyCookie(null, 'userId');
      destroyCookie(null, 'username');
      destroyCookie(null, 'profile');

      route.push('/signin');
    } else if (name === 'Overdue') {
      const currentDate = new Date();
      const overdueTasks = alltasks.filter(task => new Date(task.due_date) < currentDate);
      settasks(overdueTasks);
      setSelectedAllTasks(overdueTasks);
    }
    else {
      const filteredTasks = alltasks.filter(task => {
        const matchPriority = name === task.subname;
        //("match or not ", matchPriority, name, task.subname);
        return matchPriority;
      });
      settasks(filteredTasks);
      setSelectedAllTasks(filteredTasks);
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const user = [] //await allUser(userId);
        setUsers(user);
      } catch (error) {
        // Handle errors, e.g., set an error state
        console.error('Error fetching user data:', error);
      }
    };

    fetchData(); // Call the async function inside useEffect

  }, [isShare]); // Add dependencies to the dependency array if needed
  // Assuming you have a reference to the element you want to add the click event to


  return (

    <div className={` ${isDyslexiaMode && 'fonts'} ${themes[theme].pageBg} flex flex-row bg-[rgba(246, 246, 246, 1)] gap-5 max-md:flex-col`}>
      <div className={` w-72 min-h-fit max-md:${isOpenMenu ? ' z-50 flex w-screen h-screen min-h-fit pb-4 bg-black bg-opacity-30  overflow-y-auto fixed' : 'hidden '}`}>
        <Menu userId={userId} theme={theme} openMenu={openMenu} getmenuItem={getmenu} selected={selectedMenu} allSubjects={dataToCreateTask.allsubject} showReminder={showReminder} dueToday={totalDueToday} overDue={totalOverDue} />

      </div>
      <div className='md:hidden'>
        <Navigation theme={theme} openMenu={openMenu}></Navigation>
      </div>
      <div className='w-full'>
        <CreateNewTaskHead isDyslexiaMode={isDyslexiaMode} setIsDyslexiaMode={setIsDyslexiaMode} openForm={openForm} username={uname} setTheme={setTheme} theme={theme} />
        <div>
          {isFormOpen && <CreateTask theme={theme} userId={userId} Open={isFormOpen} onClose={closeForm} onSubmit={handleFormSubmit} allData={dataToCreateTask} />}
        </div>
        <div className={`${isReminder ? 'hidden' : 'block'} rounded-md ${themes[theme].cardBg}  shadow-custom p-1 px-6 pb-20 m-5`}>
          <Sorting name={selectedMenu} gridview={gridview} setgridview={setview} selectedpriority={selectedpriority} Setselectedpriority={setselectedpriority} priorities={allpriorities} selectedstatus={selectedstatus} Setselectedstatus={setselectedstatus} allstatuses={allstatus} sortbydate={sortByDueDate} isComplete={isComplete} theme={theme} />
          <div>
            <div className={`${gridview ? 'flex flex-row flex-wrap justify-start items-center gap-5' : 'hidden max-lg:flex max-lg:flex-row max-lg:flex-wrap max-lg:justify-start max-lg:items-center max-lg:gap-5'} max-lg:items-center max-lg:justify-center max-lg:mr-auto`}>
              {tasks && tasks.length ? tasks.map((task) => {
                return (<TaskGrid key={task.taskId} theme={theme} task={task} openDetail={openDetail} openShare={openShare} openNotification={openNotification} isComplete={isComplete} />);
              }) : ""}

            </div>
            <div className={` w-full flex flex-col gap-3 ${gridview ? 'hidden' : 'flex'} px-2 max-lg:hidden`}>
              <div className={`${theme == 'black' && 'text-white'} flex flex-row  w-full  px-4 py-2 font-medium text-base mb-3`}>
                <div className='w-[150px] '>Task name</div>
                <span className='flex flex-row gap-2 items-start  pl-[5%]  w-[25%] mr-2 m-auto'>
                  <span className='w-[50%] '>Status</span>
                  <span className='w-[50%] '>Priority</span>
                </span>
                <span className='ml-[7%]'>Type</span>

                <span className='w-[25%] flex justify-center text-center m-auto'>Subject</span>
                <span className='w-[20%] flex justify-center m-auto'>Due Date</span>

                <span className='w-[10%] '></span>
              </div>
              {tasks && tasks.length ? tasks.map((task) => {
                return <TaskList key={task.taskId} theme={theme} task={task} openDetail={openDetail} openShare={openShare} openNotification={openNotification} isComplete={isComplete} />;
              }) : ""}
            </div>
          </div>

        </div>

        <div className={`${isReminder ? 'm-5' : ''}`}>{isReminder && <Reminder theme={theme} userId={userId} setClone={gettasks} />}</div>
        {isLoading && <Loading />}
        <div>{isDetailOpen && <TaskDetail theme={theme} userId={userId} Open={isDetailOpen} onClose={closeDetail} onSubmit={handleDetailUpdate} task={selectedTaskForDetail} openShare={openShare} openNotification={openNotification} allData={dataToCreateTask} />}</div>
        <div>{isShare && <Share userId={userId} theme={theme} Open={isShare} openShare={openShare} task={sharedTask} users={users} />} </div>
        {showReminder && notifiedTask && <ReminderSetDays theme={theme} task={notifiedTask} onClose={openNotification} />}

      </div>
    </div>

  )

}

