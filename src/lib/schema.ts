import { z } from 'zod'

export const mainFormSchema = z.object( {
    pickupLocation: z.string().min(1,{message:'L\'adresse de départ est requise' }),
    pickupDate: z.string().min(1,{message:'La date de départ est requise'}),
    arrivalLocation: z.string().min(1,{message:'L\'adresse d\'arrivée est requise'}),
    pickupTime: z.string().min(1,{message:'L\'heure de départ est requise' }),

})
export const simpleJourneySchema = mainFormSchema;
export const returnJourneySchema = mainFormSchema.extend({
    returnDate: z.string().min(1, "La date de retour est requise"),
});
export type SimpleJourneySchema = z.infer<typeof simpleJourneySchema>;
export type ReturnJourneySchema = z.infer<typeof returnJourneySchema>;
export type FormData = SimpleJourneySchema & Partial<Pick<ReturnJourneySchema, "returnDate">>;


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
    phone: z.number().min(1, { message: "Le numéro de téléphone est requis" }),
    about: z.string(),
    cv: z.any(),
    consent: z.boolean().refine(val => val, {
        message: "Vous devez accepter les conditions"
    })
})
export type driverFormSchemaData = z.infer<typeof driverFormSchema>


export const popupFormSchema = z.object({
    siegeBebe: z.string().optional(),
    pancartePersonnalisee: z.string().optional(),
    serviceSecurite: z.string().min(1, "Ce champ est requis"),
    nomComplet: z.string().min(1, "Le nom complet est requis"),
    telephone: z
        .string()
        .min(10, "Le numéro de téléphone doit contenir au moins 10 chiffres"),
    email: z.string().email("Adresse e-mail invalide"),
    details: z.string().optional(),
});
export type PopupFormData = z.infer<typeof popupFormSchema>;