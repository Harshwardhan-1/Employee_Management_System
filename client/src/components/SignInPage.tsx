import {useState} from 'react';
import axios from 'axios';
import { AxiosError } from 'axios';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import '../styles/SignInPage.css';
export default function SignInPage(){
    const navigate=useNavigate();
    const [gmail,setGmail]=useState<string>('');
    const [password,setPassword]=useState<string>('');
    const handle=async(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        const send={gmail,password};
        try{
            const response=await axios.post('http://localhost:3000/api/user/oldUser',send,{withCredentials:true});
            if(response.data.message=== 'successfully checked'){
                try{
                    const response=await axios.get('http://localhost:3000/api/user/checkRole',{withCredentials:true});
                    if(response.data.message=== 'successfull'){
                        const user=response.data.data;
                        if(user.role=== 'ADMIN'){
                            navigate('/AdminPage');
                        }else if(user.role=== 'MANAGER'){
                            navigate("/ManagerPage")
                        }else if(user.role=== 'EMPLOYEE'){
                            navigate('/EmployeePage');
                        }
                    }
                }catch(err){
                    const error=err as AxiosError<{message:string}>
                    if(error.response?.data?.message=== 'gmail not found'){
                        alert('gmail not found');
                    }
                }
            }
        }catch(err){
            const error=err as AxiosError<{message:string}>;
            if(error.response?.data?.message=== 'provide proper detail'){
                alert('provide proper detail');
            }else if(error.response?.data?.message=== 'gmail not found'){
                alert('gmail not found');
                navigate('/');
            }else if(error.response?.data?.message=== 'password does not match'){
                alert('password is incorrect');
            }
        }
    }
    return(
        <>
        <div className="signin-page">
        <h1>Welcome To login Page</h1>
        <form onSubmit={handle}>
          <input type="email" placeholder='Enter your email here' value={gmail} onChange={(e)=>setGmail(e.target.value)}/>
          <input type="password" placeholder='Enter your password here' value={password} onChange={(e)=>setPassword(e.target.value)} />
              <button type='submit'>Submit</button>
              <div className="signup-link">
          Don't have an account?{" "}
          <Link to="/">Create account</Link>
        </div>
            </form> 
        </div>
        </>
    );
}