"use client";
import Submitbutton from '@/components/submitbutton';
import { allSubjectsOFAllPrograms, getPrograms, setProfile, storeUserSubjects, getProfile } from '@/lib/actions/user.actions'
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { parseCookies,destroyCookie,setCookie } from 'nookies';
import { useRouter } from 'next/navigation'
import check from '../../public/icons/check.svg'
import Image from 'next/image';
import Loading from '@/components/Loading';

const Subjects = () => {
    const router = useRouter();
    const [selectedProgram, setSelectedProgram] = useState(null);
    const [programSubjects, setProgramSubjects] = useState([]);
    const [selectedSubjects, setSelectedSubjects] = useState([]);
    const [programs, setPrograms] = useState([]);
    const [allSubjectsPrograms, setAllSubjectsProgram] = useState({});
    // const [isLoading,setIsLoading]=useState(false);
    const handleProgramChange = async (programId) => {
        if (programId) {
            setSelectedProgram(programId);
            const subjects = getSubjectsWithProgId2(programId);
            setProgramSubjects(subjects);
            setSelectedSubjects(subjects);

            //  //("programs subjects are read and marked", selectedSubjects, programSubjects);
        } else {
            //("program id is null");
        }

    };
    function getSubjectsWithProgId2(programId) {
        // //("all is ",allSubjectsPrograms);
        const d = allSubjectsPrograms[programId];
        //  //("data is from get os ",d);
        return d;
    }
    const [isLoading, setLoading] = useState(true);
    const [profile, setprofile] = useState('');
    useEffect(() => {
        const cookies = parseCookies();
        const userId = cookies.userId;
        const username = cookies.username;

        if (userId && username) {

            //("Cookies exist. User ID:", userId, "Username:", username);
            async function fetchProfile() {
               const p =cookies.profile;
                //("profile in function is ", p);

                setprofile(p);
               // setprofile(p[0].profile);
                if (p === 'completed') {
                    router.push('/alltasks');
                }
            }
            fetchProfile();
            if (profile === 'pending') {
                async function fetchPrograms() {
                    try {
                        getPrograms().then(allPrograms => {
                            setPrograms(allPrograms);
                            allSubjectsOFAllPrograms().then(data => {
                                setAllSubjectsProgram(data);
                                
                                if (allPrograms && allPrograms.length > 0) {
                                    setSelectedProgram(allPrograms[0].progId);
                                }
                                setLoading(false);
                            });
                            //setLoading(false);

                        });
                       
                        ////("data is all subje",data);
                    } catch (error) {
                        console.error('Error fetching programs:', error);
                    }
                }

                fetchPrograms();
            }


        } else {
            router.push('/signin')
        }

    }, [profile]);



    useEffect(() => {
        // Execute logic that depends on selectedProgram here
        if (selectedProgram !== null) {
            handleProgramChange(selectedProgram);
        }
    }, [selectedProgram]);


    const handleSubjectChange = (subjectId) => {
        // //("in handle subject", selectedSubjects);
        // Check if the subjectId is already in the selectedSubjects array
        if (selectedSubjects.includes(subjectId)) {
            // If it's already selected, remove it from the array

            setSelectedSubjects(selectedSubjects.filter(id => id !== subjectId));
        } else {
            // //(" If it's not selected, add it to the array");
            setSelectedSubjects([...selectedSubjects, subjectId]);
        }
    };
    const cookies = parseCookies();
    const handlecontinue = async (e) => {
        const userId = cookies.userId;
        const username = cookies.username;
        //("User ID:", userId);
        //("Username:", username);
        if (selectedSubjects.length >= 1) {
            setLoading(true);
            storeUserSubjects(userId, selectedSubjects, selectedProgram).then(insertion => {
                if (insertion === "success") {
                    //alert(insertion);
                    setProfile(userId);
                    destroyCookie(null, 'profile');

                    setCookie(null, 'profile','completed', {
                        maxAge: 30 * 24 * 60 * 60, // Cookie will expire in 30 days
                        path: '/', // Cookie is available on all paths
                      });
                    router.push('/alltasks');

                }
                else if (insertion === "error") {
                    alert("error in choose subjects");
                    setLoading(true);

                }
            });

        } else {
           
            alert("select one subject atleast");
            
        }
    }
    if (isLoading) {
        return <Loading/>
    }
    if(!cookies.userId)
    {
        router.push('/signin');
    }
    else
    {
    return (
        <div className='bg-yellow-500  w-screen min-h-screen flex justify-center items-center max-h-fit'>
            <div className="w-[458px] pt-12 pb-12  pl-12 pr-12 bg-white rounded-md shadow-md max-sm:pl-8 max-sm:pr-8 max-sm:w-[383px] ">
                <div className="text-2xl font-bold leading-10 text-center whitespace-nowrap">
                    Pick your subjects!
                </div>

                <div className='mt-12 mb-6 text-2xl font-semibold leading-10 text-center'>Program</div>
                <div className="flex flex-wrap justify-center gap-5 mx-auto w-fit">
                    {programs.map((program) => (
                        <div
                            key={program.progId}
                            className={` flex flex-row gap-2 justify-center cursor-pointer text-lg font-medium border border-yellow-500 w-max min-w-[95px] px-2 h-9 text-center pt-1 rounded-md ${selectedProgram === program.progId ? 'bg-yellow-500 text-white' : 'bg-orange-50'
                                }`}
                            onClick={() => handleProgramChange(program.progId)}
                        >
                          {selectedProgram === program.progId && <Image src={check} width={20} height={25} className=' invert' alt='check'/>}
                            {program.name}

                        </div>
                    ))}
                </div>
                <div className='text-center text-2xl font-semibold mb-6 mt-6'>Select subjects</div>

                {selectedProgram && programSubjects && programSubjects.length >= 1 && (
                    <div className='flex justify-center items-center'>
                        <div className=' flex-container'>
                            {programSubjects.map((subject) => (
                                <div key={subject.subId}
                                    className={` flex flex-row gap-2   cursor-pointer border w-28 min-w-fit py-[6px] px-1 max-h-fit  text-center  rounded-md ${selectedSubjects.includes(subject)
                                        ? 'bg-yellow-500 text-white'
                                        : 'bg-orange-50 justify-center'
                                        }`}
                                    onClick={() => handleSubjectChange(subject)}
                                >
                            {selectedSubjects.includes(subject) && <Image src={check} width={20} height={25} className=' invert' alt='check'/>}

                                    {subject.name}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                <span className='w-56 overflow-hidden'><a href='#'>  <Submitbutton message='Continue' handleSignIn={handlecontinue} /></a></span>
            </div>
        </div>

    );
 }
};
export default Subjects;
