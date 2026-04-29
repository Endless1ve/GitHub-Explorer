import { Route, Routes } from "react-router-dom"
import SearchPage from "./pages/SearchPage"
import UserPage from "./pages/UserPage"
import NotFoundPage from "./pages/NotFoundPage"



function App() {
  return (
    <Routes>
      <Route path="/" element={<SearchPage />} />
      <Route path="/user/:login" element={<UserPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
