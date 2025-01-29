
import { Routes, Route } from 'react-router-dom';
import Home from '@/pages/Home/Home';
import Service from '@/pages/Service/Service';
const Routing = () => {
    return (
        <Routes>
            <Route path="*" element={<Home />} />
            <Route path="/services/:serviceId" element={<Service />} />

        </Routes>
    );
};
export default Routing;