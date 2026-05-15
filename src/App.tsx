import { CreatePartPage, SearchPartPage, EditPartPage } from "./features/parts/index";
import NavBar from "./shared/components/navBar/NavBar"
import { Navigate, Route, Routes } from "react-router-dom"

function App() {
  return (
    <div className="bg-background h-screen flex">
      <NavBar />
      <div className="flex-1 overflow-auto space-y-4">
        <Routes>
          <Route path="/" element={<Navigate to="/parts/search" replace />} />
          <Route path="/parts" element={<Navigate to="/parts/search" replace />} />

          <Route path="/parts/create" element={<CreatePartPage />} />
          <Route path="/parts/search" element={<SearchPartPage />} />
          <Route path="/parts/:id" element={<EditPartPage />} />

          <Route path="/product/search" element={<div className="p-4">Listar Produto</div>} />
          
          <Route path="*" element={<div className="p-4">Página não encontrada</div>} />
        </Routes>
      </div>
    </div>
  )
}

export default App
