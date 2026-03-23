import {useUser} from "@clerk/clerk-react";
import FinacialrecordList from "./fiancial-record-list";
import FinancialrecordForm from "./finacial-record-form";
import "./financial-record.css";


function Dashbord(){
    const {user}=useUser();
    return(
        <div className="dashboard-container">
        <h1>Welcome {user?.firstName}! Here Are Your Finances:</h1>
        <FinancialrecordForm />
        <FinacialrecordList />
      

      
       
        </div>
    )
}

export default Dashbord;