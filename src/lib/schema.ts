import { z } from 'zod'

export const mainFormSchema = z.object( {
    departureAddress: z.string().min(1,{message:'Ce champ est requis' }),
    departureDate: z.string().min(1,{message:'Ce champ est requis'}),
    arrivalAddress: z.string().min(1,{message:'Ce champ est requis'}),
    arrivalDate: z.string().min(1,{message:'Ce champ est requis'}),

})
export type mainFormSchemaData = z.infer<typeof mainFormSchema>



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