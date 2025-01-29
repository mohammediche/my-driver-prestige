import {
    Route,
    Plane,
    FerrisWheel,
    Bus,
    Map,
    Calendar,
    Handshake,
} from "lucide-react";
import {
    TrajetPerso,
    Excursion,
    Evenement,
    Transfert,
    ParcAttraction,
    Scolaire,
    PartenariatEntreprise,
} from "../assets/index";

export const ServicesCards = [
    {
        icon: Route,
        img: TrajetPerso,
        id: "trajets-personnalises",
        title: "Trajets personnalisés",
        miniDescription: "Profitez de trajets sur-mesure, adaptés à vos besoins, 24h/24 et 7j/7.",
        description: "Avec My Driver Prestige, vos déplacements n’ont plus de limites ! Que ce soit pour un court trajet dans Paris, un transfert en Île-de-France ou un voyage longue distance, nous sommes là pour vous, 24 heures sur 24, 7 jours sur 7. De jour comme de nuit, vous pouvez faire appel à nous pour planifier vos soirées, vos rendez-vous professionnels ou même vos escapades improvisées. Nos chauffeurs vous garantissent un trajet fluide, confortable et parfaitement adapté à vos besoins, quelle que soit la distance à parcourir.",
    },
    {
        icon: Plane,
        img: Transfert,
        id: "aeroports-gares",
        title: "Aéroports et gares",
        miniDescription: "Un transfert ponctuel et sans stress, de jour comme de nuit.",
        description: "Avec My Driver Prestige, vos transferts vers les aéroports et les gares deviennent une expérience simple et sereine, un trajet rapide, ponctuel et sans stress Fini les longues files d’attente ou les casse-têtes pour trouver votre chemin ! Nos chauffeurs expérimentés connaissent tous les secteurs géographiques, leurs difficultés comme leurs raccourcis et s’assurent de vous déposer au bon endroit, à l’heure souhaitée. Que ce soit pour un départ matinal ou une arrivée tardive, ils sont disponibles 24h/24 et 7j/7 pour vous accompagner avec bien-être, aisance et efficacité.",

    },
    {
        icon: FerrisWheel,
        img: ParcAttraction,
        id: "parcs-attractions",
        title: "Les parcs d’attractions",
        miniDescription: "Prêt pour une journée magique ou pleine de sensations fortes ?",
        description: "Prêt pour une journée magique ou pleine de sensations fortes ? Avec My Driver Prestige, profitez pleinement de votre escapade dans les parcs d’attraction les plus prisés, comme Disneyland Paris, le Parc Astérix, ou même des destinations comme le Futuroscope, sans vous soucier du transport. Nos chauffeurs vous déposent directement aux portes du parc et reviennent vous chercher après une journée bien remplie. Pas besoin de penser au parking ou à la route après une avalanche d’émotions – on s’occupe de tout !",

    },
    {
        icon: Bus,
        img: Scolaire,
        id: "transports-scolaires",
        title: "Transports scolaires",
        miniDescription: "Un transport sécurisé et confortable pour vos enfants, à tout moment.",
        description: "Les chauffeurs de My Driver Prestige, hommes et femmes, sont tous formés pour garantir la sécurité et le confort de vos enfants, avec professionnalisme, bienveillance et attention. Que ce soit pour un trajet quotidien pour l’école, une activité extra-scolaire ou un retour tardif après une soirée, vous pouvez compter sur nous pour un service irréprochable.",

    },
    {
        icon: Map,
        img: Excursion,
        id: "excursions-touristiques",
        title: "Excursions touristique",
        miniDescription: "Découvrez les merveilles de Paris à votre rythme, sans contrainte.",
        description: "Avec My Driver Prestige, découvrez Paris et ses merveilles autrement : à votre rythme, dans le confort d’un véhicule privé, et accompagné d’un chauffeur qui connaît la ville comme sa poche. Imaginez commencer votre journée au pied de la majestueuse Tour Eiffel, traverser la Seine pour admirer les somptueux jardins du musée du Louvre, puis faire une halte au cœur de Montmartre, là où l’histoire et l’art se croisent à chaque coin de rue. Laissez-vous ensuite guider jusqu’à la sérénité de Notre-Dame ou l’élégance de l’Avenue des Champs-Élysées, sans jamais vous soucier du stationnement ou des distances. Chaque monument devient une étape sur votre chemin, chaque trajet une pause confortable entre deux merveilles. Grâce à nos chauffeurs professionnels, vous pouvez multiplier les découvertes en toute simplicité et savourer pleinement chaque instant de votre excursion.",

    },
    {
        icon: Calendar,
        img: Evenement,
        id: "evenements",
        title: "Évenements",
        miniDescription: "Faites de chaque trajet une expérience élégante et mémorable.",
        description: "Pour tout événement ou cérémonie, My Driver Prestige vous offre bien plus qu’un simple trajet : une véritable entrée en scène. Pour accompagner les mariés, la famille ou les invités, nous sommes en mesure de vous proposer d’autres véhicules haut de gamme pour répondre à vos besoins avec la même exigence de raffinement et de confort. Enfin, pour que la fête se termine en toute sérénité, nous proposons également un service dédié pour raccompagner vos invités à leur domicile ou à leur hôtel après les festivités.",

    },
    {
        icon: Handshake,
        img: PartenariatEntreprise,
        id: "partenariats-entreprises",
        title: "Partenariat entreprises",
        miniDescription: "Offrez un transport fiable et sur-mesure à vos collaborateurs et clients.",
        description: "Avec My Driver Prestige, offrez à vos collaborateurs et vos clients bien plus qu’un simple déplacement : un transport sur-mesure, fiable et adapté aux besoins de votre entreprise. Nous garantissons un service irréprochable, synonyme de confort et de sérénité pour des transferts ponctuels, des mises à disposition à l’heure, à la demi-journée ou à la journée, ou encore pour accueillir vos clients dès leur arrivée à l’aéroport ou à la gare. Dans le cadre d’un partenariat personnalisé, vous pourrez également bénéficier de conditions tarifaires avantageuses, selon vos besoins et la fréquence des prestations. Une solution idéale pour allier qualité de service et optimisation de vos coûts. Nos chauffeurs professionnels et discrets veillent à ce que chaque trajet reflète l’image de votre entreprise : attentive, professionnelle et orientée vers l’excellence. Avec My Driver Prestige, facilitez les déplacements de vos équipes et laissez une impression mémorable à vos clients.",

    }
];