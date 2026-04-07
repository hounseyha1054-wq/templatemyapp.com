import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import RouterPage from './router/router';
import LayoutPage from './pages/layoutpage.jsx';
function App(){
  return (
    <div>
       <BrowserRouter>
          <LayoutPage />

        <RouterPage />
          
       </BrowserRouter>
    </div>
  )
}
export default App;