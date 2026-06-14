import VerificationPage from "./pages/Sendotp.jsx"
import Home from "./pages/Home.jsx";
import Signin from "./pages/Signin.jsx";
import Signup from "./pages/Signup.jsx";
import { Route, Routes } from "react-router-dom"
const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/verifyotp" element={<VerificationPage/>}/>
        <Route path="/" index element={<Home/>}/>
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </div>
  );
};

export default App;
