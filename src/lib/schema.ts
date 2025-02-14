import { z } from 'zod'

export const mainFormSchema = z.object({
    pickupLocation: z.string().min(1, { message: 'L\'adresse de départ est requise' }),
    pickupDate: z.string().min(1, { message: 'La date de départ est requise' }),
    arrivalLocation: z.string().min(1, { message: 'L\'adresse d\'arrivée est requise' }),
    pickupTime: z.string().min(1, { message: 'L\'heure de départ est requise' }),
    passangersNumber: z.enum(["1", "2", "3", "4", "5", "6", "7"], {
        errorMap: () => ({ message: "Ce champ est requis" }),
    }),
    luggageNumber: z.enum(["1", "2", "3", "4", "5", "6", "7"], {
        errorMap: () => ({ message: "Ce champ est requis" }),
    }),

})
export const simpleJourneySchema = mainFormSchema;
export const returnJourneySchema = mainFormSchema.extend({
    returnDate: z.string().min(1, "La date de retour est requise"),
    returnPickupTime: z.string().min(1, { message: 'L\'heure du départ retour est requise' }),
});
export type SimpleJourneySchema = z.infer<typeof simpleJourneySchema>;
export type ReturnJourneySchema = z.infer<typeof returnJourneySchema>;
export type FormData = SimpleJourneySchema & Partial<ReturnJourneySchema>;


export const serviceFormSchema = z.object({
    service: z.string().min(1, "Veuillez sélectionner un service"),
    numberOfPeople: z.string().min(1, "Veuillez indiquer le nombre de personnes"),
    departureDate: z.string().min(1, "Veuillez sélectionner une date de départ"),
    returnDate: z.string().min(1, "Veuillez sélectionner une date de retour"),
    additionalInfo: z.string().optional(),
});
export type ServiceFormData = z.infer<typeof serviceFormSchema>;

export const driverFormSchema = z.object({
    fullName: z.string().min(1, { message: "Le nom complet est requis" }),
    email: z.string().email({ message: "Email invalide" }),
    phone: z.string().min(1, { message: "Le numéro de téléphone est requis" }),
    about: z.string(),
    cvFile: z.any().refine(
        (file) => {
            if (!file?.[0]) return false;
            return file[0].size <= 1024 * 1024;
        },
        { message: "Le fichier ne doit pas dépasser 1 Mo" }
    ),

    consent: z.boolean().refine(val => val, {
        message: "Vous devez accepter les conditions"
    })
})
export type driverFormSchemaData = z.infer<typeof driverFormSchema>


export const popupFormSchema = z.object({
    siegeBebe: z.enum(["oui", "non"], {
        errorMap: () => ({ message: "Ce champ est requis" }),
    }),
    pancartePersonnalisee: z.enum(["oui", "non"], {
        errorMap: () => ({ message: "Ce champ est requis" }),
    }),
    serviceSecurite: z.enum(["oui", "non"], {
        errorMap: () => ({ message: "Ce champ est requis" }),
    }),
    rehausseur: z.enum(["oui", "non"], {
        errorMap: () => ({ message: "Ce champ est requis" }),
    }),
    prenom: z.string().min(1, "Le prénom est requis"),
    nom: z.string().min(1, "Le nom est requis"),
    telephone: z
        .string()
        .min(10, "Le numéro de téléphone doit contenir au moins 10 chiffres"),
    email: z.string().email("Adresse e-mail invalide"),
    details: z.string().optional(),



});
export const simplePopupFormSchema = popupFormSchema;
export const returnPopupFormSchema = popupFormSchema.extend({
    returnPickupLocation: z.string().min(1, { message: 'L\'adresse de départ est requise' }),
    returnArrivalLocation: z.string().min(1, { message: 'L\'adresse d\'arrivée est requise' }),
});
export const servicePopupSchema = popupFormSchema.omit({
    siegeBebe: true,
    pancartePersonnalisee: true,
    rehausseur: true,
});
export type simplePopupFormSchema = z.infer<typeof simplePopupFormSchema>;
export type returnPopupFormSchema = z.infer<typeof returnPopupFormSchema>;
export type servicePopupSchema = z.infer<typeof servicePopupSchema>;
export type PopupFormData = simplePopupFormSchema & Partial<returnPopupFormSchema>;

