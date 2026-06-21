import { BrowserRouter, Route, Routes } from "react-router-dom"
import AdminLayout from "./AdminLayout"
import FormData from "./FormData"
import TableEl from "./TableEl"

const App = () => {
  return (
    <div className="">
        {/* <FormData /> */}
        {/* <TableEl /> */}
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<AdminLayout />} />
            </Routes>
        </BrowserRouter>
    </div>
  )
}

export default App
