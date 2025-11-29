import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { MdTask, MdDashboard } from "react-icons/md";
import { SlCalender } from "react-icons/sl";
import { SiGoogleanalytics, SiBackendless, SiXendit, SiZend, SiZendesk } from "react-icons/si";
import { AiOutlineTeam } from "react-icons/ai";
import { IoSettingsSharp, IoLogOutSharp, IoClose } from "react-icons/io5";
import { IoIosHelpBuoy, IoIosMail, IoMdArrowDropup } from "react-icons/io";
import { FaDownload } from "react-icons/fa6";
import { CiSearch, CiBellOn } from "react-icons/ci";
import { LuMousePointer2 } from "react-icons/lu";
import { BsEmojiSmile, BsArrowUpRight, BsArrowUpRightCircle, BsCameraVideoFill } from "react-icons/bs";
import { HiMenuAlt3 } from "react-icons/hi";
import { GiThrustBend } from "react-icons/gi";
import { CiPause1 } from "react-icons/ci";
import { FaSquare } from "react-icons/fa";

const Dashboard1 = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (

    <div className="flex h-screen overflow-hidden bg-white relative">

      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="md:hidden absolute top-4 left-3 z-50 flex gap-4 bg-green-600 text-white p-2 rounded-lg shadow-lg"
      >
        {sidebarOpen ? <div className='md:hidden absolute top-8 left-60 z-50 bg-green-600 text-white '> <IoClose size={24} /> </div> : <HiMenuAlt3 size={24} />}
      </button>


      <aside className={`fixed mt-2 ml-2 mb-2 md:static z-40 h-full w-64 bg-gray-100 p-5 flex flex-col rounded-r-2xl md:rounded-2xl transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 shrink-0`}>
        <div className='flex items-center gap-2'>
          <div className="w-10 h-10 bg-white  border-2 border-green-600/20  rounded-full">
            <div className='w-8 h-8 bg-green-400  rounded-full'></div>
          </div>
          <h2 className="text-xl font-semibold">Donezo</h2>
        </div>
        <nav className='mt-9 overflow-y-auto flex-1 no-scrollbar'>
          <p className='text-xs text-gray-500 hover:text-black'>MENU</p>
          <div className='flex group gap-3 items-center mt-3.5' onClick={() => setSidebarOpen(false)}>
            <div><MdDashboard size={20} className='text-gray-400 group-hover:text-green-700' /></div>
            <Link to='/' className='text-gray-500 text-lg group-hover:text-black'>Dashboard</Link>

          </div>
          <div className='flex group gap-3 items-center mt-3.5' onClick={() => setSidebarOpen(false)}>
            <div><MdTask size={20} className='text-gray-400 group-hover:text-green-700' /></div>
            <Link to='/task' className='text-gray-500 text-lg group-hover:text-black'>Tasks</Link>
            <div className='bg-green-700 text-white ml-auto text-xs px-1.5 rounded-md '>12+</div>
          </div>
          <div className='flex group gap-3 items-center mt-3.5' onClick={() => setSidebarOpen(false)}>
            <div><SlCalender size={20} className='text-gray-400 group-hover:text-green-700' /></div>
            <Link to='/task' className='text-gray-500 text-lg group-hover:text-black'>Calender</Link>

          </div>
          <div className='flex group gap-3 items-center mt-3.5' onClick={() => setSidebarOpen(false)}>
            <div><SiGoogleanalytics size={20} className='text-gray-400 group-hover:text-green-700' /></div>
            <Link to='/task' className='text-gray-500 text-lg group-hover:text-black'>Analytics</Link>

          </div>
          <div className='flex group gap-3 items-center mt-3.5' onClick={() => setSidebarOpen(false)}>
            <div><AiOutlineTeam size={20} className='text-gray-400 group-hover:text-green-700' /></div>
            <Link to='/task' className='text-gray-500 text-lg group-hover:text-black'>Team</Link>

          </div>
          <div>
            <p className='text-xs text-gray-500 hover:text-black mt-9'>GENERAL</p>
            <div className='flex group gap-3 items-center mt-3.5' onClick={() => setSidebarOpen(false)}>
              <div><IoSettingsSharp size={20} className='text-gray-400 group-hover:text-green-700' /></div>
              <Link to='/task' className='text-gray-500 text-lg group-hover:text-black'>Settings</Link>

            </div>
            <div className='flex group gap-3 items-center mt-3.5' onClick={() => setSidebarOpen(false)}>
              <div>< IoIosHelpBuoy size={20} className='text-gray-400 group-hover:text-green-700' /></div>
              <Link to='/task' className='text-gray-500 text-lg group-hover:text-black'>Help</Link>

            </div>
            <div className='flex group gap-3 items-center mt-3.5' onClick={() => setSidebarOpen(false)}>
              <div>< IoLogOutSharp size={20} className='text-gray-400 group-hover:text-green-700' /></div>
              <Link to='/task' className='text-gray-500 text-lg group-hover:text-black'>Logout</Link>

            </div>
          </div>
          <div className='w-full mt-25 bg-linear-to-br from-green-700 via-green-800 to-green-900 rounded-2xl relative shadow-lg'>

            <div className='p-2 w-full rounded-t-2xl'>
              <FaDownload
                size={20}
                className='bg-white/80 text-green-800 p-1 rounded-xl shadow-md'
              />
            </div>


            <div className='absolute  top-0 right-0 w-10 h-10 rounded-full bg-green-300/30 blur-[1px]'></div>

            <div className='p-2'>
              <p className='text-white text-sm font-semibold'>
                Download Our <br /> Mobile App
              </p>
              <p className='text-green-200 text-[8px]'>
                Get easy in another way
              </p>
            </div>

            <div className='p-2 flex justify-center'>
              <button className='bg-white text-green-800 w-full py-1 text-xs rounded-lg font-semibold shadow hover:bg-gray-100 transition'>
                Download
              </button>
            </div>

          </div>

        </nav>

      </aside>

      <div className="flex-1 flex flex-col h-full overflow-hidden md:ml-2">


        <div className="mx-2 mt-1 flex shrink-0 items-center justify-between h-16 bg-gray-100 rounded-2xl px-6 ">

          <div className="relative w-40 sm:w-52 md:w-72 ml-8 md:ml-0">
            <CiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input
              type="search"
              placeholder="Search task..."
              className="p-2 pl-10 pr-10 bg-white rounded-2xl w-full outline-none text-sm"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-500 text-white p-1.5 rounded-full text-xs hover:bg-gray-600 transition">
              <LuMousePointer2 size={14} />
            </button>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <button className="bg-white w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center shadow-sm hover:bg-gray-200 transition">
              <IoIosMail size={18} className="text-gray-600 md:w-5 md:h-5" />
            </button>

            <button className="bg-white w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center shadow-sm hover:bg-gray-200 transition">
              <CiBellOn size={20} className="text-gray-600 md:w-6 md:h-6" />
            </button>

            <button className="hidden sm:flex bg-white w-8 h-8 md:w-10 md:h-10 rounded-full items-center justify-center shadow-sm hover:bg-gray-200 transition">
              <BsEmojiSmile size={20} className="text-gray-600 md:w-6 md:h-6" />
            </button>

            <div className="hidden lg:flex flex-col leading-tight">
              <p className="text-black font-medium text-sm">Totok Michael</p>
              <p className="text-gray-500 text-xs">tmichael20@mail.com</p>
            </div>

          </div>
        </div>


        <div className="mx-2 mt-1  bg-gray-100 flex-1 rounded-2xl p-4 overflow-y-auto xl:overflow-y-hidden">
          <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-4'>
            <div className='flex flex-col'>
              <h1 className='text-black text-4xl'>Dashboard</h1>
              <p className='text-gray-400'>Plan,Prioritize,and accomplish your tasks with ease</p>
            </div>
            <div className='flex gap-4 w-full md:w-auto'>
              <button className='bg-linear-to-br w-full md:w-45 from-green-600 via-green-700 to-green-800 p-4 rounded-full text-white'>+ Add Project</button>
              <button className='border-2 w-full md:w-45 p-4 rounded-full text-green-800'>Import Data</button>
            </div>
          </div>


          <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 mt-1.5'>
            <div className='w-full bg-linear-to-br from-green-800 via-green-700 to-green-600 rounded-2xl'>
              <div className='flex justify-between p-2'>
                <p className='text-white'>Total Project</p>
                <p className=''><BsArrowUpRight size={12} className='bg-white w-7 h-7 p-1 rounded-full ' /></p>
              </div>
              <div className='p-2'>
                <h1 className='text-5xl text-white'>24</h1>
                <div className='flex items-center '>
                  <div className='text-xs mt-2 w-7 h-5 bg-green-600 flex p-1 rounded-md items-center border-2 border-green-700'>5<IoMdArrowDropup className='text-white' />

                  </div>
                  <p className='ml-2 text-green-500'>Increased from last month</p>
                </div>

              </div>


            </div>
            <div className='w-full bg-white rounded-2xl'>
              <div className='flex justify-between p-2'>
                <p className='font-semibold'>Ended Project</p>
                <p className=''><BsArrowUpRightCircle size={12} className=' w-8 h-8   ' /></p>
              </div>
              <div className='p-2'>
                <h1 className='text-5xl text-black'>10</h1>
                <div className='flex items-center'>
                  <div className='text-xs mt-2 w-7 h-5 bg-green-200 flex p-1 rounded-md items-center border-2 border-green-700'>5<IoMdArrowDropup className='text-black' />

                  </div>
                  <p className='ml-2 text-green-500'>Increased from last month</p>
                </div>

              </div>


            </div>
            <div className='w-full bg-white rounded-2xl'>
              <div className='flex justify-between p-2'>
                <p className='font-semibold'>Running Project</p>
                <p className=''><BsArrowUpRightCircle size={12} className=' w-8 h-8   ' /></p>
              </div>
              <div className='p-2'>
                <h1 className='text-5xl text-black'>12</h1>
                <div className='flex items-center'>
                  <div className='text-xs mt-2 w-7 h-5 bg-green-200 flex p-1 rounded-md items-center border-2 border-green-700'>5<IoMdArrowDropup className='text-black' />

                  </div>
                  <p className='ml-2 text-green-500'>Increased from last month</p>
                </div>

              </div>


            </div>
            <div className='w-full rounded-2xl bg-white'>
              <div className='flex justify-between p-2'>
                <p className=' font-semibold'>Pending Project</p>
                <p className=''><BsArrowUpRightCircle size={12} className='w-8 h-8' /></p>
              </div>
              <div className='p-2'>
                <h1 className='ml-2 text-5xl text-black'>2</h1>


                <p className='ml-2 text-green-500 mt-2'>On Discuss</p>


              </div>


            </div>

          </div>

          <div className='relative'>
            <div className='flex flex-col lg:flex-row mt-2 gap-2 '>
              <div className='w-full lg:w-2/4 bg-white rounded-2xl p-2 h-auto lg:h-50'>
                <p className='text-black font-semibold'>Project Analytics</p>
                <div className='flex justify-around lg:gap-11 overflow-x-auto'>

                  <div className='flex flex-col items-center mt-10'>
                    <div className='w-8 lg:w-11 h-18 rounded-b-2xl rounded-t-2xl bg-linear-to-br from-gray-700 via-gray-200 to-gray-800 '></div>
                    < p className='text-gray-500'>S</p>
                  </div>
                  <div className='flex flex-col items-center mt-6'>
                    <div className='w-8 lg:w-11 h-22 rounded-b-2xl rounded-t-2xl bg-green-700 '></div>
                    < p className='text-gray-500'>M</p>
                  </div>
                  <div className='flex flex-col items-center mt-12'>
                    <div className='w-8 lg:w-11 h-16 rounded-b-2xl rounded-t-2xl bg-green-300 '></div>
                    < p className='text-gray-500'>T</p>
                  </div>

                  <div className='flex flex-col items-center mt-2'>
                    <div className='w-8 lg:w-11 h-26 rounded-b-2xl rounded-t-2xl bg-green-900 '></div>
                    < p className='text-gray-500'>W</p>
                  </div>

                  <div className='flex flex-col items-center mt-2'>
                    <div className='w-8 lg:w-11 h-26 rounded-b-2xl rounded-t-2xl bg-linear-to-br from-gray-700 via-gray-200 to-gray-800 '></div>
                    < p className='text-gray-500'>T</p>
                  </div>

                  <div className='flex flex-col items-center mt-12'>
                    <div className='w-8 lg:w-11 h-16 rounded-b-2xl rounded-t-2xl bg-linear-to-br from-gray-700 via-gray-200 to-gray-800 '></div>
                    < p className='text-gray-500'>F</p>
                  </div>

                  <div className='flex flex-col items-center mt-6'>
                    <div className='w-8 lg:w-11 h-22 rounded-b-2xl rounded-t-2xl bg-linear-to-br from-gray-700 via-gray-200 to-gray-800 '></div>
                    < p className='text-gray-500'>S</p>
                  </div>
                </div>

              </div>
              <div className='w-full lg:w-1/4 rounded-2xl bg-white h-auto lg:h-65 xl:h-50 pb-2 '>
                <div className='flex justify-between p-2'>
                  <p className='text-black font-semibold'>Remainders</p>

                </div>
                <div className='p-2'>
                  <h1 className='ml-2 text-xl text-black'>Meeting with Arc <br /> Company</h1>


                  <p className='ml-2 text-gray-400 mt-2'>Time : 02.00pm-04.00pm</p>

                  <button className='flex items-center lg:ml-0  gap-3 ml-2 xl:ml-12 bg-linear-to-br w-full lg:w-40 mt-2 from-green-600 via-green-700 to-green-800 text-white p-2 rounded-2xl justify-center '><BsCameraVideoFill /> Start Meeting</button>

                </div>


              </div>

              <div className='w-full lg:w-1/4 h-auto lg:h-auto xl:h-70 rounded-2xl bg-white pb-2 lg:pb-0'>
                <div className='flex justify-between p-2'>
                  <p className='font-semibold'> Project</p>
                  <button className='border-2 w-18 p-1 rounded-full text-green-800'>+ New</button>
                </div>

                <div className='flex flex-col gap-0.5'>
                  <div className='flex gap-5 items-center ml-4'>
                    <div>
                      <GiThrustBend size={15} className='text-blue-400' />
                    </div>
                    <div className='flex flex-col'>
                      <p>Develop Api Endpoints</p>
                      <p className='text-xs text text-gray-400'>Due Date: Nov 6,2024</p>

                    </div>

                  </div>
                  <div className='flex gap-5 items-center ml-4'>
                    <div>
                      <SiBackendless size={15} className='text-green-500' />
                    </div>
                    <div className='flex flex-col'>
                      <p>Onboarding Flow</p>
                      <p className='text-xs text text-gray-400'>Due Date: Nov 28,2024</p>

                    </div>

                  </div>
                  <div className='flex gap-5 items-center ml-4'>
                    <div>
                      <SiXendit size={15} className='text-amber-300' />
                    </div>
                    <div className='flex flex-col'>
                      <p>Build Dashboard</p>
                      <p className='text-xs text text-gray-400'>Due Date: Nov 30,2024</p>

                    </div>

                  </div>
                  <div className='flex gap-5 items-center ml-4'>
                    <div>
                      <SiZend size={15} className='text-pink-400' />
                    </div>
                    <div className='flex flex-col'>
                      <p>Optimize Page Load</p>
                      <p className='text-xs text text-gray-400'>Due Date: Dec 5,2024</p>

                    </div>

                  </div>
                  <div className='flex gap-5 items-center ml-4'>
                    <div>
                      <SiZendesk size={15} className='text-cyan-500' />
                    </div>
                    <div className='flex flex-col'>
                      <p>Cross-Browser Testing</p>
                      <p className='text-xs text text-gray-400'>Due Date: Dec 6,2024</p>

                    </div>

                  </div>
                </div>

              </div>

            </div>



            <div className="flex flex-col xl:absolute top-50 gap-4 items-start mt-2 ">
              <div className="w-full xl:w-lg rounded-2xl bg-white p-2">
                <div className="flex justify-between p-1">
                  <p className="font-semibold">Team Collaboration</p>
                  <button className="border-2 w-30  p-1 rounded-full text-green-800">+ Add Member</button>
                </div>

                <div className='flex flex-col gap-1'>
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-5 sm:items-center ml-4 ">
                    <p className='bg-pink-200 w-10 rounded-full p-2 text-center'>AD</p>
                    <div className="flex flex-col">
                      <p>Alexandra Deff</p>
                      <p className="text-xs text-black font-semibold"><span className='text-gray-400'>Working on </span>GitHub Project Repository</p>

                    </div>
                    <span className="text-xs font-medium bg-green-100 text-green-600 px-3 py-1 rounded-full sm:ml-auto w-24 text-center">Completed</span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-5 sm:items-center ml-4 mb-2">
                    <p className='bg-green-200 w-10 rounded-full p-2  text-center'>EA</p>
                    <div className="flex flex-col">
                      <p>Edwin Adenike</p>
                      <p className="text-xs text-black font-semibold  "><span className='text-gray-400'>Working on </span> Integrator User Authentication System</p>
                    </div>
                    <span className="text-xs w-24 font-medium bg-yellow-100 text-yellow-600 px-3 py-1 rounded-full text-center sm:ml-auto">In Progress</span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-5 sm:items-center ml-4 mb-2">
                    <p className='bg-blue-200 w-10 rounded-full p-2  text-center'>IO</p>
                    <div className="flex flex-col">
                      <p>Issac Oluwatomiwa</p>
                      <p className="text-xs text-black font-medium"><span className='text-gray-400'>Working on </span> Deep Search and Filter Functionality</p>
                    </div>
                    <span className="text-xs w-24 font-medium bg-red-100 text-red-600 px-3 py-1 rounded-full text-center sm:ml-auto">Pending</span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-5 sm:items-center ml-4 mb-2">
                    <p className='bg-yellow-200 w-10 rounded-full p-2  text-center'>DO</p>
                    <div className="flex flex-col">
                      <p>David Oshoodi</p>
                      <p className="text-xs text-black font-semibold"><span className='text-gray-400'>Working on </span> Responsive Layout for Homepage</p>
                    </div>
                    <span className="text-xs w-24 font-medium bg-yellow-100 text-yellow-600 px-3 py-1 rounded-full text-center sm:ml-auto">In Progress</span>
                  </div>
                </div>

              </div>

              <div className='flex flex-col md:flex-row xl:flex-col  gap-2 w-full xl:w-auto'>
                <div className='flex flex-col w-full md:w-1/2 xl:w-94 xl:absolute top-0.5 left-130 bg-white rounded-2xl p-2'>
                  <div>
                    <p className='font-semibold'>Project Process</p>
                  </div>
                  <div className='flex justify-center'>
                    <div className=' w-40 h-40 rounded-full mt-2 relative'>
                      <div className="absolute inset-0  rounded-full border-8 border-gray-300"></div>
                      <div className='absolute inset-0 rounded-full border-8 border-green-400 border-r-transparent border-t-transparent border-b-transparent'  ></div>
                      <div className='absolute inset-0 rounded-full border-8 border-green-900  border-l-transparent border-r-transparent border-b-transparent '  ></div>
                      <div className="absolute inset-4   flex flex-col items-center justify-center ">
                        <p className="text-2xl font-bold">49%</p>
                        <p>Project Ended</p>

                      </div>
                    </div>
                  </div>
                  <div className='flex gap-2 justify-center items-center mt-5 '>
                    <div className='flex items-center gap-1'>
                      <div className='w-4 h-4 bg-green-400 rounded-full'>
                      </div>
                      <div>Completed</div>
                    </div>
                    <div className='flex items-center gap-1'>
                      <div className='w-4 h-4 bg-green-900 rounded-full'>
                      </div>
                      <div>Inprogress</div>
                    </div>
                    <div className='flex items-center gap-1'>
                      <div className='w-4 h-4 bg-gray-400 rounded-full'>
                      </div>
                      <div>Pending </div>
                    </div>
                  </div>


                </div>
                <div className='bg-linear-to-br from-green-500 via-teal-500 to-teal-900 w-full md:w-1/2 xl:w-73 xl:absolute top-20 left-230 p-2 rounded-2xl'>
                  <p className='text-white text-lg mt-2' >Time Tracker</p>
                  <p className='text-white text-4xl text-center mt-6'>01:24:08</p>
                  <div className='flex gap-2 mt-6 justify-center'>
                    <div  >
                      <CiPause1 size={20} className='text-green-600 bg-white w-9 h-9 p-1 rounded-full' />
                    </div>
                    <div  >
                      <FaSquare size={20} className='text-white bg-teal-300 w-9 h-9 p-1 rounded-full' />
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard1