import './App.css'
import 'bootstrap/dist/css/bootstrap.css';
import Navbar from './pages/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Searchbar from './pages/Searchbar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Salary from './pages/Salary';
import Form from './pages/form';




function App() {

  return (
    <>  
      <BrowserRouter>
        <div className='container-fluid'>
          <Navbar/>
        </div>
        <Routes>
          <Route path="/Searchbar" element={<Searchbar />}></Route>
          <Route path='/Login' element={<Login/>}></Route>
          <Route path='/Signup' element={<Signup/>}></Route>
          <Route path='/' element={<Searchbar/>}></Route>
          <Route path='/Salary' element={<Salary/>}></Route>
          <Route path='/Form' element={<Form/>}> 
          </Route>
          
        </Routes>
 

      </BrowserRouter> 
    </>
  )
}

export default App;
