import api from "../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
const authhooks = () => {
  let navigate = useNavigate();
  const signup = async (input) => {
    
    let res = await api.post("/api/Signup", input);
    if (res.status === 201) {
      toast.success(res.data.message);
      navigate("/verifyotp", { state: { isverify: true, ...res.data } });
    } else {
      
      if (res.data.success) {
        alert(input.attemps)
        if (input.attemps<=1) {
        
          navigate("/signup", { state: res.data.attempscount });
        }
        toast.error(res.data.message);
        return
      }

      toast.error(res.data);
    }
  };
  const Verifyotp = async (info) => {
    let res = await api.post("/api/verifyotp", info);
    if (res.status === 200) {
      toast.success(res.data);
    } else {
      toast.error(res.data);
    }
  };
  return { signup, Verifyotp };
};
export default authhooks;
