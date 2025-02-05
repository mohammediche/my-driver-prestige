import DriverBanner from "@/components/Banners/DriverBanner";
import PartnersBanner from "@/components/Banners/PartnersBanner";
import { Services } from "@/components/Services/Services";
import { About } from "@/components/about/About";
import { Hero } from "@/components/hero/Hero";
import OurValues from "@/components/ourValues/OurValues";
import { ContactComponent } from "@/components/contact/ContactComponent";


const Home = () => {

    return (
        <div className="w-full min-h-screen bg-black">
            <Hero />
            <About />
            <Services />
            <PartnersBanner />
            <OurValues />
            <DriverBanner />
            <ContactComponent />
        </div>
    )


}
export default Home