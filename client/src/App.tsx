import {Routes,Route} from 'react-router-dom';
import SignUpPage from "./components/SignUpPage"
import SignInPage from './components/SignInPage';
import AdminPage from './components/AdminPage';
function App() {
  return (
    <>
     <Routes>
      <Route path='/' element={<SignUpPage />}></Route>
      <Route path='/SignInPage' element={<SignInPage />}></Route>
      <Route path='/AdminPage' element={<AdminPage />}></Route>
     </Routes>
    </>
  )
}

export default App
