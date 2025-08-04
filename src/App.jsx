import { useState } from 'react'
import './App.css'
import Body from './assets/Components/Body'
import {Provider} from "react-redux";
import appStore from './utils/Redux/appStore';

function App() {
  const [count, setCount] = useState(0)

  return (
    <Provider store={appStore}>
     <Body />
    </Provider>
  )
}

export default App
