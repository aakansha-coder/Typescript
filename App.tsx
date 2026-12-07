import './App.css'
import { Counter } from './components/counter.tsx';
import {  StudentClass } from './components/student.tsx';

function App() {
  

  return (
    <>
      
      <div>

          <h2>Documentation</h2>
          <StudentClass name="headphones" price= {5000} />
          <StudentClass name="iphone" price={10000} />
        </div>  
        <div>
          <Counter/>
        </div>
    </>
  );
}

export default App;
