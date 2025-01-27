import MainForm from "@/components/MainForm/MainForm";
import CustomServiceForm from "@/components/customServiceForm/CustomServiceForm";
import DriverForm from "@/components/driverForm/DriverForm";


const Home = () => {

    return (
        <div>
        <MainForm />

        <CustomServiceForm/>

        <DriverForm/>
        </div>
    )


}
export default Home