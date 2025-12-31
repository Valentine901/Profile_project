import { useNavigate } from "react-router-dom"
export function Logout(){
    const navigate = useNavigate();
    const logoutBtn = () => {
        localStorage.removeItem("access_token")
        navigate("/")
    }
    
    return (
         <button className="bg-red-500" onClick={logoutBtn}>Logout</button>
    )
}

