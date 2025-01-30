// import MainForm from "@/components/MainForm/MainForm";
// import CustomServiceForm from "@/components/customServiceForm/CustomServiceForm";
// import DriverForm from "@/components/driverForm/DriverForm";
import DriverBanner from "@/components/Banners/DriverBanner";
import PartnersBanner from "@/components/Banners/PartnersBanner";
import { Services } from "@/components/Services/Services";
import { About } from "@/components/about/About";
import { Header } from "@/components/header/Header";
import { Hero } from "@/components/hero/Hero";
import OurValues from "@/components/ourValues/OurValues";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/footer/Footer";


const Home = () => {

    return (
        <div className="w-full min-h-screen">
            {/* <MainForm />

        <CustomServiceForm/>

        <DriverForm/> */}
            <Header />
            <Hero />
            <About />
            <Services />
            <PartnersBanner />
            <OurValues />
            <DriverBanner />
            <Contact />
            <Footer />
        </div>
    )


}
export default Home