import BgHero from "../../assets/images/bg-hero.png";
import MainForm from "../MainForm/MainForm";
export const Hero = () => {
  return (
    <div className="relative w-full md:pt-32 pt-16 bg-black">
      <div
        className="inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            `url(${BgHero})`,
          backgroundPosition: "center 60%",
        }}
      >
        <div className="inset-0 bg-black bg-opacity-50" />
        <div className="relative h-[75%] max-w-7xl mx-auto p-6 flex flex-col justify-center"> {/**h-full */}
          <h1 className="text-white text-4xl md:text-6xl font-bold mb-8">
            POUR UNE EXPÉRIENCE UNIQUE,
            <br />
            ROULEZ AVEC MY DRIVER PRESTIGE
          </h1>
          <p className="text-white text-base md:text-lg max-w-3xl shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            Nous vous offrons bien plus qu'un simple trajet. Que vous
            choisissiez un véhicule hybride pour vos besoins quotidiens ou une
            prestation premium pour un événement exceptionnel, l'équipe s'engage
            à rendre chaque voyage unique grâce à un service rigoureux et une
            attention à tous les détails.
          </p>
        </div>
      </div>
      <MainForm />
    </div>
  );
};




