import App from "../App";
import { CounterProvider} from "./components/Counter";
import React from 'react'

function index() {
  return (
    <div>
    <CounterProvider>
        <App/>
        </CounterProvider>
    </div>
  )
}

export default index