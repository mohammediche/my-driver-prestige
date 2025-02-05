import { BrowserRouter } from "react-router-dom";
import Routing from "@/routes/Routing";
import ScrollToTop from "./components/ScrollToTop";
import {PopupProvider} from "@/components/context/PopupContext";
import {Popup} from "@/components/Popup.tsx/Popup";

const App = () => {

  return (
      <PopupProvider>
         <BrowserRouter>
            <ScrollToTop />
            <Routing />
             <Popup />
         </BrowserRouter>
     </PopupProvider>
  );
};

export default App;
