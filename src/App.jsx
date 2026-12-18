import { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";

import Navbar from "./Components/Navbar.jsx";
import Footer from "./Components/Footer.jsx";
import Home from "./Pages/Home.jsx";
import AboutUs from "./Pages/AboutUs.jsx";
import Work from "./Pages/Work.jsx";
import Migration from "./Pages/Migration.jsx";
import Dependent from "./Pages/Dependent.jsx";
import Visitor from "./Pages/Visitor.jsx";
import Student from "./Pages/Student.jsx";
import Videos from "./Pages/Videos.jsx";
import English from "./Pages/English.jsx";
import Ielts from "./Pages/Ielts.jsx";
import PTE from "./Pages/PTE.jsx";
import TOEFL from "./Pages/TOEFL.jsx";
import Duolingo from "./Pages/Duolingo.jsx";
import Cambridge from "./Pages/Cambridge.jsx";
import Acadmic from "./Pages/Acadmic.jsx";
import ContactUs from "./Pages/ContactUs.jsx";
import News from "./Pages/News.jsx";
import NewsArticle from "./Pages/NewsArtical.jsx";
import Blogs from "./Pages/Blogs.jsx";
import BlogsArticle from "./Pages/BlogsArtical.jsx";
import Brochures from "./Pages/Brochures.jsx";
import PointsCalculator from "./Pages/PointsCalculator.jsx";
import StudentvisaAustralia from "./Pages/StudentvisaAustralia.jsx";
import StudentvisaDubai from "./Pages/StudentvisaDubai.jsx";
import StudentvisaFrance from "./Pages/StudentvisaFrance.jsx";
import StudentvisaGermany from "./Pages/StudentVisaGermany.jsx";
import StudentvisaSingapore from "./Pages/StudentvisaSingapore.jsx";
import StudentvisaGeorgia from "./Pages/StudentvisaGeorgia.jsx";
import StudentvisaRussia from "./Pages/StudentvisaRussia.jsx";
import StudentvisaNewzealand from "./Pages/StudentvisaNewzealand.jsx";
import StudentvisaCanada from "./Pages/StudentvisaCanada.jsx";
import StudentvisaUsa from "./Pages/StudentvisaUsa.jsx";
import StudentvisaUk from "./Pages/StudentvisaUk.jsx";
import StudentvisaEurope from "./Pages/StudentvisaEurope.jsx";
import PointsCalculatorCanada from "./Pages/PointsCalculatorCanada.jsx";
import Terms from "./Pages/Terms.jsx";
import Policy from "./Pages/Policy.jsx";
import Refund from "./Pages/Return.jsx";
import AI from "./Pages/AI.jsx";
import ScrollToTop from "./Components/ScrollToTop.jsx";

function App() {
  useEffect(() => {
    const scriptUrl = "https://unpkg.com/@elevenlabs/convai-widget-embed";
    if (document.querySelector(`script[src="${scriptUrl}"]`)) return;

    const script = document.createElement("script");
    script.src = scriptUrl;
    script.async = true;
    script.type = "text/javascript";
    document.body.appendChild(script);
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us/" element={<AboutUs />} />

        <Route path="/services/work-visa/" element={<Work />} />
        <Route path="/services/migration-visa/" element={<Migration />} />
        <Route path="/services/dependent-visa/" element={<Dependent />} />
        <Route path="/services/visitor-visa/" element={<Visitor />} />
        <Route path="/services/student-visa/" element={<Student />} />

        <Route path="/latest-update/videos/" element={<Videos />} />
        <Route path="/latest-update/news/" element={<News/>} />
        <Route path="/news/:slug/" element={<NewsArticle />} />

        <Route path="/latest-update/blogs/" element={<Blogs/>} />
        <Route path="/blogs/:slug/" element={<BlogsArticle />} />


        <Route path="/english-test/" element={<English />} />
        <Route path="/english-test/ielts/" element={<Ielts />} />
        <Route path="/english-test/pte/" element={<PTE />} />
        <Route path="/english-test/toefl/" element={<TOEFL/>} />
        <Route path="/english-test/duolingo/" element={<Duolingo/>} />
        <Route path="/english-test/cambridge-c1-advanced/" element={<Cambridge/>} />
        <Route path="/english-test/languagecert-academic/" element={<Acadmic/>} />
        <Route path="/contact-us/" element={<ContactUs/>}/>
        <Route path="/brochures/" element={<Brochures/>}/>
        <Route path="/migration-assessment/points-calculator-australia/" element={<PointsCalculator/>}/>
        <Route path="/services/student-visa/australia/" element={<StudentvisaAustralia/>}/>
        <Route path="/services/student-visa/dubai/" element={<StudentvisaDubai/>}/>
        <Route path="/services/student-visa/france/" element={<StudentvisaFrance/>}/>
        <Route path="/services/student-visa/germany/" element={<StudentvisaGermany/>}/>
        <Route path="/services/student-visa/singapore/" element={<StudentvisaSingapore/>}/>
        <Route path="/services/student-visa/georgia/" element={<StudentvisaGeorgia/>}/>
        <Route path="/services/student-visa/russia/" element={<StudentvisaRussia/>}/>
        <Route path="/services/student-visa/new-zealand/" element={<StudentvisaNewzealand/>}/>
        <Route path="/services/student-visa/canada/" element={<StudentvisaCanada/>}/>
        <Route path="/services/student-visa/usa/" element={< StudentvisaUsa/>}/>
        <Route path="/services/student-visa/united-kingdom/" element={<StudentvisaUk/>}/>
        <Route path="/services/student-visa/europe/" element={<StudentvisaEurope/>}/>
        <Route path="/migration-assessment/points-calculator-canada/" element={<PointsCalculatorCanada/>}/>
        <Route path="/terms-services/" element={<Terms/>}/>
        <Route path="/privacy-policy/" element={<Policy/>}/>
        <Route path="/cancellation-and-refund-policy/" element={<Refund/>}/>
        <Route path="/aritificial-intelligence-use-policy/" element={<AI/>}/>
      </Routes>
      {/* <elevenlabs-convai
        agent-id="agent_5301m9chrsqtfha9770akjetzgy8"
      ></elevenlabs-convai> */}
      <Footer />
    </Router>
  );
}

export default App;