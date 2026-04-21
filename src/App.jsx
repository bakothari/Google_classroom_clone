import { IoMdMenu, IoMdMore } from "react-icons/io";
import { FaPlus } from "react-icons/fa6";
import { IoApps, IoCalendarClearOutline } from "react-icons/io5";
import { MdHomeFilled, MdOutlineArchive, MdOutlineSettings } from "react-icons/md";
import { GoTasklist } from "react-icons/go";
import { GraduationCap, Contact } from 'lucide-react';
import './App.css'
import { LuFolder } from "react-icons/lu";
import classroom from "./assets/logo.png";


function App() {


  return (
    <>
      <div className="all-container">
        <div className="navbar">
          <div className="left-s">
            <nav>
              <ul>
                <li>
                  <IoMdMenu className="menu" />
                </li>
                <li>

                  <img src={classroom} alt="logo" className="logo" />


                </li>
                <li><a href="#">Classroom</a></li>
              </ul>
            </nav>
          </div>

          <div className="right-s">
            <nav>
              <ul>
                <li>
                  <FaPlus />
                </li>
                <li>
                  <IoApps />
                </li>
                <li>
                  <div className="user">B</div>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="main">
          <div className="sidebar">
            <nav>
              <ul>
                <li className="blue"><MdHomeFilled />Home</li>
                <li><IoCalendarClearOutline />Calender</li>
                <li><GraduationCap />Enrolled</li>
                <li><MdOutlineArchive />Archive</li>
                <li><MdOutlineSettings />Setting</li>
              </ul>
            </nav>
          </div>
          <div className="cards">
           
            <div className="card">
              <div
                className="head"
                style={{
                  backgroundImage: `url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqP3rT5b2gJHC7EBHzdw5TM56etWb2c3OWyjunxDR2dIELDzyu")`
                }}
              >
                <a href="#" className="classes">Classroom-1</a>

                <div className="company">
                  <div className="profile">
                    <div className="text">R</div>
                  </div>
                </div>
              </div>

              <div className="line"></div>

              <div className="btn">
                <div className="icon"><Contact /></div>
                <div className="icon"><LuFolder /></div>
                <div className="icon"><MdOutlineSettings /></div>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="card">
              <div
                className="head"
                style={{
                  backgroundImage: `url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqP3rT5b2gJHC7EBHzdw5TM56etWb2c3OWyjunxDR2dIELDzyu")`
                }}
              >
                <a href="#" className="classes">Classroom-2</a>

                <div className="company">
                  <div className="profile">
                    <div className="text">R</div>
                  </div>
                </div>
              </div>

              <div className="line"></div>

              <div className="btn">
                <div className="icon"><Contact /></div>
                <div className="icon"><LuFolder /></div>
                <div className="icon"><MdOutlineSettings /></div>
              </div>
            </div>
            






          </div>

        </div>
      </div>
    </>
  )
}

export default App
