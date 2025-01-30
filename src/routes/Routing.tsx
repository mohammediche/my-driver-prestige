
import { Routes, Route } from 'react-router-dom';
import Home from '@/pages/Home/Home';
import { Service } from '@/pages/Service/Service';
import Layout from './Layout';
const Routing = () => {
    return (
        <Routes>
            {/* Toutes les pages passent par le Layout */}
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="/services/:serviceId" element={<Service />} />
            </Route>
        </Routes>
    );
};
export default Routing;