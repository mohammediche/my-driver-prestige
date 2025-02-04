
import { Routes, Route } from 'react-router-dom';
import Home from '@/pages/Home/Home';
import { Service } from '@/pages/Service/Service';
import Layout from './Layout';
import { Driver } from '@/pages/Driver/Driver';
import Contact from '@/pages/Contact/Contact';
import { Propos } from '@/pages/Propos/Propos';
const Routing = () => {
    return (
        <Routes>
            {/* Toutes les pages passent par le Layout */}
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="/services/:serviceId" element={<Service />} />
                <Route path="/chauffeur" element={<Driver />} />
                <Route path="/a-propos" element={<Propos />} />
                <Route path="/contact" element={<Contact />} />
            </Route>
        </Routes>
    );
};
export default Routing;