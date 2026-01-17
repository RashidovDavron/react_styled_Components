import './App.scss';
import "bootstrap/dist/css/bootstrap.min.css";
import HeaderPage from './components/Pages/HeaderPage/HeaderPage';
import VanillaPage from './components/Pages/VanillaPage/VanillaPage';
import CourseDescriptionPage from './components/Pages/CourseDescriptionPage/CourseDescriptionPage';
import YouSelfPage from './components/Pages/YouSelfPage/YouSelfPage';
import LearnersPage from './components/Pages/LearnersPage/Learners Page';
import FooterPage from './components/Pages/FooterPage/FooterPage';


function App() {
  return (
    <>
      <div className="App">
        <HeaderPage />
        <VanillaPage />
        <CourseDescriptionPage />
        <YouSelfPage />
        <LearnersPage />
        <FooterPage />
      </div >

    </>
  );
}

export default App;
