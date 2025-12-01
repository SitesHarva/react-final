import './App.css'
import type {FC} from "react";
import {Outlet} from "react-router";

const App: FC = () => {

  return (
    <div className='App-Layout'>
        <Outlet/>
    </div>
  )
}

export default App
