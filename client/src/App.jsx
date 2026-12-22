import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Owners from './sections/Owners';
import Portfolio from './sections/Portfolio';
import Process from './sections/Process';
import ServiceArea from './sections/ServiceArea';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

export default function App(){
  return <><Navbar/><main><Hero/><About/><Services/><Owners/><Portfolio/><Process/><ServiceArea/><Contact/></main><Footer/><WhatsAppFloat/></>;
}
