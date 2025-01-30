import { ServicesCards } from "@/const";

export const ServicesMenu = () => {

    return (
        <div className="w-[800px] mt-2 bg-white rounded-lg shadow-lg p-6 grid grid-cols-3 gap-6">
            {ServicesCards.map((item, index) => (
                <a href={`/services/${item.id}`}
                    key={index}
                    className="flex items-start space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg"
                >
                    <div className="p-2 bg-gray-100 rounded-lg">
                        <item.icon className="h-6 w-6 text-gray-600" />
                    </div>
                    <div>
                        <h3 className="font-medium">{item?.title}</h3>
                        <p className="text-sm text-gray-500">{item?.miniDescription}</p>
                    </div>
                </a>
            ))}
        </div>
    )
};