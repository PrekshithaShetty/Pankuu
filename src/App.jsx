import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Surprise from "./pages/Surprise";
import Message from "./pages/Message";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path='/' element={<Home />} />
        <Route path='/surprise' element={<Surprise />} />
        <Route path='/message' element={<Message />} />

      </Routes>

    </BrowserRouter>

  )
}

export default App