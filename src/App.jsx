import { useState, useEffect } from 'react'
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import './styles/App.css'
import Top from './component/Top'
import Left from './component/Left'
import Tomato from './component/concenstrate/Tomato'
import Todo from './component/work/Todo'
import Right from './component/Right'
import Calendar from './component/work/Calendar'
import Sound from './component/concenstrate/Sound'
import Bottom from './component/Bottom'
import Lvl from './component/work/Lvl'
import StudyStatsPanel from './component/concenstrate/StudyStatsPanel'
import Setting from './component/Set/Setting'
import Login from './component/Login'
import { setNavigate } from './utils/request';
import { getUserInfo } from './api/user';
import SpinePet from './component/SpinePet/SpinePet';
import AiChat from './component/AIchat/AiChat';

// 背景元素组件，只在非登录页面显示
// const BackgroundElements = () => {
//   const location = useLocation();
//   const isLoginPage = location.pathname === '/login';

//   if (isLoginPage) return null;

//   return (
//     <div className="background-elements">
//       {nightModeEnabled && }
//     </div>
//   );
// };

const RouterWrap = () => {
  const navigate = useNavigate();
  setNavigate(navigate);

  useEffect(() => {
    if (localStorage.getItem('token')) {
      navigate('/main')
    } else { navigate('/login') }
  }, [navigate])
  return (<Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/main" element={<Main />} />
  </Routes>)
}

function Main() {
  const [showTodo, setShowTodo] = useState(false)
  const [showAll, setShowAll] = useState(true)
  const [left, setLeft] = useState('tomato')
  const [isShow, setShow] = useState(false)
  const [info, setInfo] = useState('')
  const [isTomatoActive, setTomatoActive] = useState(false)
  const [tomatoComplete, setTomatoComplete] = useState(false)
  const [nightModeEnabled, setNightModeEnabled] = useState(false)
  const [isNight, setIsNight] = useState(false)

  useEffect(() => {
    if (nightModeEnabled) {
      const hour = new Date().getHours()
      setIsNight(hour >= 18 || hour < 6)
      const interval = setInterval(() => {
        const h = new Date().getHours()
        setIsNight(h >= 18 || h < 6)
      }, 60000)
      return () => clearInterval(interval)
    } else {
      setIsNight(false)
    }
  }, [nightModeEnabled])

  useEffect(() => {
    document.body.className = isNight ? 'night' : 'day'
  }, [isNight])

  const handleNightModeToggle = (enabled) => {
    setNightModeEnabled(enabled)
  }

  const spineData = '/spine.json'
  const getUserInfo1 = async () => {
    try {
      const res = await getUserInfo()
      console.log(res.data);

      setInfo(res.data)

    } catch (err) {
      console.log(err)
    }
  }
  useEffect(() => {
    getUserInfo1()
  }, [])
  return (<div >
    <Left showAll={showAll} setLeft={setLeft} setShow={setShow} left={left} isShow={isShow} />
    <Top isTomatoComplete={tomatoComplete} onTomatoCompleteReset={() => setTomatoComplete(false)} />
    {left === 'tomato' && isShow ? <Tomato onTomatoStatusChange={setTomatoActive} onTomatoComplete={() => setTomatoComplete(true)} /> : null}
    {left === 'todo' && isShow ? <Todo showTodo={showTodo} setShowTodo={setShowTodo} /> : null}
    {left === 'math' && isShow ? <StudyStatsPanel /> : null}
    {left === 'sound' && isShow ? <Sound onNightModeToggle={handleNightModeToggle} nightModeEnabled={nightModeEnabled} /> : null}
    {left === 'calendar' && isShow ? <Calendar /> : null}
    <Right showAll={showAll} setLeft={setLeft} setShow={setShow} left={left} isShow={isShow} setShowAll={setShowAll} lvl={info.level ? info.level : null} />
    {left === 'lvl' && isShow ? <Lvl lvl={info.level} experience={info.experience} /> : null}
    {left === 'setting' && isShow ? <Setting setShow={setShow} data={info} seChangetData={setInfo} /> : null}
    {left === 'talk' && isShow ? <AiChat data={info} /> : null}
    <Bottom />
    <SpinePet spineData='/spine.json' scale={0.11} autoPlay={true} isTomatoActive={isTomatoActive} />
  </div>
  )
}

function App() {
  console.log('App component rendering');

  return (<>
    {/* <img src="/background/computer.png" alt="电脑" className="computer" /> */}
    <RouterWrap />
  </>
  )
}

export default App
