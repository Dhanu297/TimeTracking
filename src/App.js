import logo from './logo.svg';
 import {useState}  from "react"
import './App.css';
import UserProfile from './Components/UserProfile/UserProfile';
 import TimeFrame from "./Components/TimeFrame/TimeFrame";
import ActivityCard from './Components/ActivityCard/ActivityCard';

function App() {
  const [timeframe, setTimeframe] = useState('Weekly');
  return (
    <div className="App">
      <div className='MainDiv'>
    <div className='dashboard'>   
         <UserProfile/>    
        <TimeFrame selectedTimeframe={timeframe} setTimeframe={setTimeframe}/>   
        </div>
    <div className='activities'>
        <ActivityCard timeframe={timeframe}/>
        </div>
    </div>
    </div>
  );
}

export default App;
