import { PreparingMeeting } from "@/assets";
import DriverForm from "@/components/driverForm/DriverForm";
export function Driver() {
    return (
        <main className="w-full min-h-screen bg-white p-8 mt-12">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-semibold text-center mb-12 pb-2 border-b-2 border-[#D8FF91]">
                    Rejoignez l'équipe My Driver Prestige !
                </h1>
                <div className="space-y-6 mb-12">
                    <p className="text-lg">
                        Vous êtes chauffeur VTC et recherchez un poste stable au sein d'une
                        entreprise sérieuse et professionnelle ?
                    </p>
                    <p className="text-lg">
                        Rejoindre notre équipe, c'est intégrer une structure où le respect,
                        la qualité de service et le bien-être des collaborateurs sont au
                        cœur de nos valeurs.
                    </p>
                    <div className="mt-8">
                        <h2 className="text-xl font-semibold mb-4">
                            Pourquoi nous rejoindre ?
                        </h2>
                        <ul className="space-y-2">
                            <li>• Un contrat en salariat pour plus de stabilité,</li>
                            <li>• Une entreprise à l'écoute de ses chauffeurs,</li>
                            <li>• Des conditions de travail adaptées à vos ambitions,</li>
                        </ul>
                    </div>
                    <h3 className="text-lg font-medium">
                        Prêt(e) à rejoindre une équipe dynamique et engagée ? Postulez dès
                        maintenant !
                    </h3>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    <DriverForm />
                    <div className="hidden md:block max-h-[600px]">
                        <img
                            src={PreparingMeeting}
                            alt="Business meeting"
                            className="w-full h-full object-cover rounded-lg"
                        />
                    </div>
                </div>
            </div>
        </main>
    );
}