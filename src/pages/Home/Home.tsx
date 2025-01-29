// import MainForm from "@/components/MainForm/MainForm";
// import CustomServiceForm from "@/components/customServiceForm/CustomServiceForm";
// import DriverForm from "@/components/driverForm/DriverForm";
import { Header } from "@/components/header/Header";
import { Hero } from "@/components/hero/Hero";


const Home = () => {

    return (
        <div className="w-full min-h-screen">
            {/* <MainForm />

        <CustomServiceForm/>

        <DriverForm/> */}
            <Header />
            <Hero />
        </div>
    )


}
export default Home