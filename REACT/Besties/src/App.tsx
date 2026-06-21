import { BrowserRouter, Route, Routes } from "react-router-dom"
import 'remixicon/fonts/remixicon.css'
import 'animate.css';
import Home from "./Components/Home"
import Login from "./Components/Login"
import Singup from "./Components/Singup"
import Layout from "./Components/app/Layout"
import Dashboard from "./Components/app/Dashboard"
import Post from "./Components/app/Post"
import Video from "./Components/app/Video";
import Audio from "./Components/app/Audio";
import Chat from "./Components/app/Chat";
import NotFound from "./Components/NotFound";
import Context from "./Context";
import { useState } from "react";
import { ToastContainer } from "react-toastify";
import AuthGuards from "./guards/AuthGuards";
// import RedirectGuards from "./guards/RedirectGuards";
import 'font-awesome/css/font-awesome.min.css'
import FriendsList from "./Components/app/Friend/FriendsList";

const App = () => {
  const [session,setsession] = useState(null)
  return (
    <Context.Provider value={{session,setsession}}>
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home />} />
            {/* <Route element={<RedirectGuards />}> */}
              <Route path="/login" element={<Login />} />
              <Route path="/singup" element={<Singup />} />
            {/* </Route>? */}
            {/* // Route Protect With Guards  */}
            <Route element={<AuthGuards />}>
              <Route path="/app" element={<Layout />}>
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="posts" element={<Post />} />
                <Route path="friends" element={<FriendsList />} />
                <Route path="vidoe-chat/:id" element={<Video />} />
                <Route path="audio-call/:id" element={<Audio />} />
                <Route path="chat/:id" element={<Chat />} />
              </Route>
            </Route>
            <Route path="*" element={<NotFound />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </Context.Provider>

  )
}

export default App
