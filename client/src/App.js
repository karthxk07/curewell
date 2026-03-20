import { BrowserRouter, Route, Routes } from 'react-router';
import HomePage from './pages/HomePage';
import DoctorsView from './views/DoctorsView';
import SpecializationView from './views/SpecializationView';
import UpdateDoctorsView from './views/UpdateDoctorView';
import AddDoctorView from './views/AddDoctorView';
import SurgeriesTodayView from './views/SurgeriesTodayView';
import AddSpecializationView from './views/AddSpecializationView';
import DoctorsSpecializationView from './views/DoctorsSpecializationView';
import AddSurgeryView from './views/AddSurgeryView';
import AddDoctorSpecializationView from './views/AddDoctorSpecializationView';
import UpdateSurgeryView from './views/UpdateSurgeryView';
import HomeView from './views/HomeView';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage />} >
          <Route index element={<HomeView />} />
          <Route path='doctors' element={<DoctorsView />} />
          <Route path='doctors/update' element={<UpdateDoctorsView />} />
          <Route path='doctors/add' element={<AddDoctorView />} />
          <Route path='doctors/:specializationCode' element={<DoctorsSpecializationView />} />

          <Route path='specializations' element={<SpecializationView />} />
          <Route path='specializations/add' element={<AddSpecializationView />} />

          <Route path='surgeries/today' element={<SurgeriesTodayView />} />
          <Route path='surgeries/add' element={<AddSurgeryView />} />
          <Route path='surgeries/update' element={<UpdateSurgeryView />} />

          <Route path='doctor/specializations/add' element={<AddDoctorSpecializationView />} />
        </Route>
      </Routes>

    </BrowserRouter>
  );
}

export default App;
