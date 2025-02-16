import { useState, useEffect, useRef } from "react";
import { MapPin } from "lucide-react";
import { UseFormSetValue, UseFormWatch } from "react-hook-form";

interface Address {
    properties: {
        label: string;
    };
}

interface AddressSearchFieldProps {
    name: string;
    register: any;
    error?: string;
    placeholder?: string;
    className?: string;
    watch: UseFormWatch<any>;
    setValue: UseFormSetValue<any>;
}

const AddressSearch: React.FC<AddressSearchFieldProps> = ({
    name,
    register,
    error,
    placeholder = "Rechercher",
    className,
    watch,
    setValue,
}) => {
    const [results, setResults] = useState<Address[]>([]); // Suggestions d'adresses
    const isManualSelection = useRef(false); // Empêcher la requête après sélection
    const query = watch(name) || ""; // Synchroniser avec React Hook Form

    useEffect(() => {
        if (isManualSelection.current) {
            isManualSelection.current = false;
            return;
        }

        if (query.length > 2) {
            const delayDebounceFn = setTimeout(() => {
                fetch(`https://api-adresse.data.gouv.fr/search/?q=${encodeURIComponent(query)}&limit=5`)
                    .then((response) => response.json())
                    .then((data) => {
                        setResults(data.features || []);
                    })
                    .catch((error) => {
                        console.error("Erreur lors de la recherche d'adresse :", error);
                    });
            }, 300);

            return () => clearTimeout(delayDebounceFn);
        } else {
            setResults([]);
        }
    }, [query]);

    const handleAddressClick = (address: Address) => {
        isManualSelection.current = true;
        setValue(name, address.properties.label);
        setResults([]);
    };

    return (
        <div className="relative">
            <MapPin
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
            />
            <input
                {...register(name)}
                type="text"
                value={query}
                onChange={(e) => setValue(name, e.target.value)}
                placeholder={placeholder}
                className={className ? className : `w-full pl-10 pr-4 py-2 rounded-lg bg-white ${error ? "border-2 border-red-500" : ""}`}
            />

            {results.length > 0 && (
                <ul className="absolute z-10 bg-white rounded-md shadow-md w-full mt-1 border border-gray-300">
                    {results.map((result, index) => (
                        <li
                            key={index}
                            onClick={() => handleAddressClick(result)}
                            className="p-2 hover:bg-gray-100 cursor-pointer"
                        >
                            {result.properties.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default AddressSearch;

