import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

// Auth / Menu
import LoginPage          from './Components/LoginComponent/LoginPage';
import RegisterUser       from './Components/LoginComponent/RegisterUser';
import AdminMenu          from './Components/LoginComponent/AdminMenu';
import StudentMenu        from './Components/LoginComponent/StudentMenu';

// Item pages
import LostItemRegistration  from './Components/ItemComponent/LostItemRegistration';
import LostItemReport        from './Components/ItemComponent/LostItemReport';
import FoundItemRegistration from './Components/ItemComponent/FoundItemRegistration';
import FoundItemReport       from './Components/ItemComponent/FoundItemReport';
import MatchItemReport       from './Components/ItemComponent/MatchItemReport';
import MatchItemSearch       from './Components/ItemComponent/MatchItemSearch';
import StudentReport from './Components/LoginComponent/StudentReport';
import ChatMessage from './Components/ChatComponent/ChatMessage';
import PersonalDetails from './Components/LoginComponent/PersonalDetails';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>

          {/* ── Auth ── */}
          <Route path="/"          element={<LoginPage />} />
          <Route path="/register"  element={<RegisterUser />} />

          {/* ── Menus ── */}
          <Route path="/admin-menu"   element={<AdminMenu />} />
          <Route path="/student-menu" element={<StudentMenu />} />

          {/* ── Lost Items ── */}
          <Route path="/lost-entry" element={<LostItemRegistration />} />
          <Route path="/lost-list"  element={<LostItemReport />} />       {/* AdminMenu → Lost Item List  */}

          {/* ── Found Items ── */}
          <Route path="/found-entry" element={<FoundItemRegistration />} />
          <Route path="/found-list"  element={<FoundItemReport />} />     {/* AdminMenu → Found Item List */}

          {/* ── Match Items ── */}
          <Route path="/match-list"    element={<MatchItemReport />} />   {/* AdminMenu → Match Item List */}
          <Route path="/search/:pid"   element={<MatchItemSearch />} />   {/* Student search flow        */}

          <Route path='/student-repo' element={<StudentReport/>}/>
          <Route path='/chat' element={<ChatMessage />} />

          <Route path='/personal-details' element={<PersonalDetails />} />

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;