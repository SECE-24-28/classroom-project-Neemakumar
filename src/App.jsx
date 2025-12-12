import "./App.css";
import CourseComponent from "./course-component/course-component";
import HelloWorldComponent from "./hello-world/hello-world-component";
import UserTable from "./hello-world/table";
import ImpactAtAGlanceComponent from "./impact-at-glance/impact-component";
import LeadersTomorrowComponent from "./leaders-tommorrow/leaders-tomorrow-component";
import OurPromiseComponent from "./our-promises-component/our-promises-component";
import PositioningComponent from "./positioning/position-component";
import TrustedbyComponent from "./trusted-by/trusted-by-component";
import { Route, Routes } from "react-router-dom";
import FourNotFourComponent from "./404-component/four-not-four-component";
import FurnitureComponent from "./figma-component-one/furniture-component/furniture-component";
import OurFacilitiesComponent from "./figma-component-one/our-facilities-component/our-facilities-component";
import AdditionOperationComponent from "./addition-operation-in-state/addition-operation-component";
import SymbolOfExcellenceComponent from "./vision-component/vision-component";
import UserFetchViaEmail from "./user-fetch-via-email/user-fetch-via-email";
import SignupFormComponent from "./signup-form-api/signup-form-component";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/eshwar" element={<HelloWorldComponent />} />
        <Route path="/our-promise" element={<OurPromiseComponent />} />
        <Route path="/" element={<TrustedbyComponent />} />
        <Route path="/leetcode/:id" element={<SymbolOfExcellenceComponent />} />
        <Route path="*" element={<FourNotFourComponent />} />
        <Route path="/addition-operation" element={<AdditionOperationComponent />} />
        <Route path="/signup-form" element={<SignupFormComponent />} />
        <Route path="/user-fetch-path" element={<UserFetchViaEmail />} />
      </Routes>
    </div>
  );
}

export default App;