import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader2, X } from "lucide-react";
import { simplePopupFormSchema, returnPopupFormSchema, servicePopupSchema, type PopupFormData } from "@/lib/schema";
import AddressSearch from "@/pages/Home/AddressSearch";

interface QuoteModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: PopupFormData) => Promise<void>;
    isServiceForm?: boolean;
    isReturnJourney?: boolean;
    isSubmitting?: boolean;
}
const FormModel = ({ isOpen, onClose, onSubmit, isServiceForm, isReturnJourney, isSubmitting }: QuoteModalProps) => {

    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
        setValue,
    } = useForm<PopupFormData>({
        resolver: zodResolver(isServiceForm ? servicePopupSchema : isReturnJourney ? returnPopupFormSchema : simplePopupFormSchema),
    });


    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="rounded-2xl p-6 w-full max-w-2xl mx-4 relative max-h-[90vh] overflow-y-auto">
                <button
                    onClick={onClose}
                    className="absolute right-8 top-8 text-gray-400 hover:text-gray-800"
                >
                    <X size={24} />
                </button>

                <div className="w-full bg-white p-4 md:p-8">
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="max-w-2xl mx-auto space-y-6"
                    >
                        <h1 className="text-2xl font-bold mb-8">
                            Finaliser votre demande de devis :
                        </h1>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {!isServiceForm && (
                                <>
                                    <div>
                                        <label className="text-black text-sm mb-2 block">Siège bébé</label>
                                        <select
                                            {...register("siegeBebe")}
                                            className="w-full p-3 border rounded-md bg-white"
                                            defaultValue=""
                                        >
                                            <option value="" disabled hidden></option>
                                            <option value="oui">Oui</option>
                                            <option value="non">Non</option>
                                        </select>
                                        {errors.siegeBebe && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {errors.siegeBebe.message}
                                            </p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="text-black text-sm mb-2 block">Réhausseur</label>
                                        <select
                                            {...register("rehausseur")}
                                            className="w-full p-3 border rounded-md bg-white"
                                            defaultValue=""
                                        >
                                            <option value="" disabled hidden></option>
                                            <option value="oui">Oui</option>
                                            <option value="non">Non</option>
                                        </select>
                                        {errors.rehausseur && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {errors.rehausseur.message}
                                            </p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="text-black text-sm mb-2 block">Pancarte personnalisée</label>
                                        <select
                                            {...register("pancartePersonnalisee")}
                                            className="w-full p-3 border rounded-md bg-white"
                                            defaultValue=""
                                        >
                                            <option value="" disabled hidden></option>
                                            <option value="oui">Oui</option>
                                            <option value="non">Non</option>
                                        </select>
                                        {errors.pancartePersonnalisee && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {errors.pancartePersonnalisee.message}
                                            </p>
                                        )}
                                    </div>
                                </>
                            )}

                            <div>
                                <label className="text-black text-sm mb-2 block">Service de sécurité rapprochée</label>
                                <select
                                    {...register("serviceSecurite")}
                                    className="w-full p-3 border rounded-md bg-white"
                                    defaultValue=""
                                >
                                    <option value="" disabled hidden>

                                    </option>
                                    <option value="oui">Oui</option>
                                    <option value="non">Non</option>
                                </select>
                                {errors.serviceSecurite && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.serviceSecurite.message}
                                    </p>
                                )}
                            </div>
                            <div>
                                <input
                                    {...register("prenom")}
                                    placeholder="Prénom"
                                    className="w-full p-3 border rounded-md"
                                />
                                {errors.prenom && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.prenom.message}
                                    </p>
                                )}
                            </div>
                            <div>
                                <input
                                    {...register("nom")}
                                    placeholder="Nom"
                                    className="w-full p-3 border rounded-md"
                                />
                                {errors.nom && (
                                    <p className="text-red-500 text-sm mt-1">{errors.nom.message}</p>
                                )}
                            </div>
                            <div>
                                <input
                                    {...register("telephone")}
                                    placeholder="Numéro de téléphone"
                                    className="w-full text-black p-3 border rounded-md"
                                />
                                {errors.telephone && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.telephone.message}
                                    </p>
                                )}
                            </div>
                            <div>
                                <input
                                    {...register("email")}
                                    placeholder="Adresse e-mail"
                                    type="email"
                                    className="w-full text-black p-3 border rounded-md"
                                />
                                {errors.email && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.email.message}
                                    </p>
                                )}
                            </div>
                        </div>

                        {!isServiceForm && (
                            <div>
                                {isReturnJourney ? (
                                    <>
                                        <h2 className="text-gray mb-2 ">le trajet retour :</h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="flex flex-col">
                                                <AddressSearch
                                                    name="returnPickupLocation"
                                                    register={register}
                                                    error={''}
                                                    placeholder="Adresse de départ"
                                                    className={"w-full p-3 border rounded-md"}
                                                    watch={watch}
                                                    setValue={setValue}
                                                />
                                                {errors.returnPickupLocation && (
                                                    <p className="text-red-500 text-sm mt-1">
                                                        {errors.returnPickupLocation.message}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="flex flex-col">
                                                <AddressSearch
                                                    name="returnArrivalLocation"
                                                    register={register}
                                                    error={''}
                                                    placeholder="Adresse d'arrivée"
                                                    className={"w-full p-3 border rounded-md"}
                                                    watch={watch}
                                                    setValue={setValue}
                                                />
                                                {errors.returnArrivalLocation && (
                                                    <p className="text-red-500 text-sm mt-1">
                                                        {errors.returnArrivalLocation.message}
                                                    </p>
                                                )}
                                            </div>


                                        </div>
                                    </>
                                ) : null}

                                <textarea
                                    {...register("details")}
                                    placeholder="Dites-nous en plus..."
                                    className="w-full p-3 mt-4 border rounded-md h-32"
                                />
                                {errors.details && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.details.message}
                                    </p>
                                )}
                            </div>

                        )}

                        <button
                            type="submit"
                            className={`w-full font-medium py-4 px-6 rounded-lg transition-all duration-200 flex items-center justify-center
                             ${isSubmitting ? "bg-gray-600 text-gray-300 cursor-not-allowed" : "bg-[#d1ff1a] text-black hover:bg-[#b8e617]"}`}
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="animate-spin mr-2" size={20} />
                                    En cours...
                                </>
                            ) : (
                                <>
                                    Demander un devis gratuitement
                                    <ArrowRight size={20} />
                                </>

                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default FormModel
