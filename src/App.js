import { BrowserRouter, Routes, Route } from 'react-router-dom';

import ShowList from './components/pages/ShowList';
import Create from './components/pages/Create';
import Update from './components/pages/Update';
import Detail from './components/pages/Detail';

function App() {
  return (
    <BrowserRouter>
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<ShowList />} />
          <Route path="/list" element={<ShowList />} />
          
          <Route path="/create" element={<Create />} />
          
          <Route path="/detail/:id" element={<Detail />} />
          
          <Route path="/update/:id" element={<Update />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
