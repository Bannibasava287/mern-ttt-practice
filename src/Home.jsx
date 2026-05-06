import ChildHome from "./ChildHome";
import Menu from "./Menu";
import AdminMenu from "./AdminMenu";
export default function Home(){


    return(

        <>
        <div className="container-fluid py-5">
            <div className="container">
        <h1>Home page of our application</h1>
        <ChildHome  name ="Banni"/>

        <Menu userType ="admin"/>
        </div> 
        </div>
        
        </>
    );
}