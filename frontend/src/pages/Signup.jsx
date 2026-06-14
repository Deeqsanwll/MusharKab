import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Custombtn from "../components/Custombtn";
import authhooks from "../hooks/Useauth";
import { useEffect } from "react";
import Custominput from "../components/Custominput";
import { User, Mail, Lock, EyeOff, Eye } from "lucide-react";
import CustomPhone from "../components/CustomPhone";
import Token from "../store/Token";
import { formattime } from "../services/ExactTime";
const Signup = () => {
  let attempscount = useLocation().state
  const { signup } = authhooks();
  const [maxlength, setmaxlength] = useState(null);
  const [loading, setloading] = useState(false);
  const [hashpass, sethashpass] = useState(false);
  const [attemps, setattemps] = useState(null)
  const [inputform, setinputform] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    publickey: "",
    

  });
  const HandleSignup = async (e) => {
    
    e.preventDefault();
    
    setloading(true);
    let res = await signup({inputform,})
    setloading(false);
  };
  const HandleChange = (key, e) => {
    setinputform((prevData) => ({
      ...prevData,
      [key]: e.target.value,
    }));
  };
  useEffect(() => {
    let interval = setInterval(() => {
      let { decoded, currentTime } = Token(attempscount)
      if (decoded?.exp && currentTime) return setattemps(decoded.exp - currentTime)
    }, 1000);
    return () => clearInterval(interval)
  }, [attempscount])


  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <h2 className="mt-6 text-3xl text-center font-bold tracking-tight text-gray-900">
          Register to Your account
        </h2>

        <form novalidate className="mt-8 space-y-6" onSubmit={HandleSignup}>
          <div className="space-y-4">
            <Custominput
              Icons={<User size={25} />}
              Label="Name"
              Input={inputform.name}
              HandleChange={(e) => HandleChange("name", e)}
              Keyboard="Enter Your Name"
            />
            <Custominput
              Keyboard="Enter Your E-mail"
              Input={inputform.email}
              HandleChange={(e) => HandleChange("email", e)}
              Label="E-mail"
              Icons={<Mail size={20} />}
            />
            <Custominput
              Keyboard="Enter Your Password"
              Label="Password"
              Input={inputform.password}
              HandleChange={(e) => HandleChange("password", e)}
              HashpassIcon={hashpass ? <Eye /> : <EyeOff />}
              Type="password"
              Hashpass={hashpass}
              HandleHidePass={() => sethashpass(!hashpass)}
              Icons={<Lock size={20} />}
            />

            <CustomPhone
              maxlength={maxlength}
              setmaxlength={setmaxlength}
              Input={inputform.phone}
              HandleChange={(data) => {
                setinputform({ ...inputform, phone: data.e, data });
              }}
            />

          </div>

          <div>
            <Custombtn
              keyboard="Signup"
              loading={loading}
              disable={loading}
              space="mt-10"
            />
          </div>
        </form>

        <div className="mt-2 text-center space-y-3 text-sm text-gray-600">
          <p>
            Already have an account?{" "}
            <Link
              to="/signin"
              className="font-medium  text-indigo-600 hover:text-indigo-500"
            >
              Signin
            </Link>
          </p>
              {attemps>=1&&
              <p>
            
        
          Too many registration attempts. Please try again in <span className="text-black dark:text-white">{formattime(attemps)} </span> minutes
          </p>}
        </div>
      </div>
    </div>
  );
};

export default Signup;
