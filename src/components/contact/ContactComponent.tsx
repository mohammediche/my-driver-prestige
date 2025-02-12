import { ParisView } from "@/assets/";
import CustomServiceForm from "../customServiceForm/CustomServiceForm";
export const ContactComponent = () => {
    return (
        <section className="w-full py-20">
            <div className="text-center mb-12">
                <h3 className="text-4xl font-bold text-white mb-4">
                    Contactez-nous
                </h3>
                <div className="h-1 w-32 bg-[#D8FF91] mx-auto"></div>
            </div>
            <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 items-center">
                <div className="flex flex-col gap-6">
                    <CustomServiceForm />
                </div>
                <div className="w-full max-w-xs sm:max-w-md mx-auto hidden md:block ml-6 lg:ml-12">
                    <img
                        src={ParisView}
                        alt="Paris view"
                        className="w-full h-[500px] object-cover rounded-3xl"
                    />
                </div>
            </div>
        </section>
    );
};
