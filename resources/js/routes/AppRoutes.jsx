import { Routes, Route } from 'react-router-dom';
import AdminApp from '../admin/AdminApp';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ScrollToTop from '../components/layout/ScrollToTop';
import Home from '../pages/Home';
import About from '../pages/About';
import Services from '../pages/Services';
import ServiceDetail from '../pages/ServiceDetail';
import Portfolio from '../pages/Portfolio';
import Industries from '../pages/Industries';
import WhyChooseUs from '../pages/WhyChooseUs';
import Pricing from '../pages/Pricing';
import Testimonials from '../pages/Testimonials';
import FAQ from '../pages/FAQ';
import Blog from '../pages/Blog';
import BlogPost from '../pages/BlogPost';
import Careers from '../pages/Careers';
import RequestService from '../pages/RequestService';
import BookConsultation from '../pages/BookConsultation';
import Contact from '../pages/Contact';
import Privacy from '../pages/Privacy';
import Terms from '../pages/Terms';
import NotFound from '../pages/NotFound';

function PublicLayout() {
    return (
        <div className="main-content">
            <ScrollToTop />
            <Navbar />
            <main className="page-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/services/:slug" element={<ServiceDetail />} />
                    <Route path="/portfolio" element={<Portfolio />} />
                    <Route path="/industries" element={<Industries />} />
                    <Route path="/why-choose-us" element={<WhyChooseUs />} />
                    <Route path="/pricing" element={<Pricing />} />
                    <Route path="/testimonials" element={<Testimonials />} />
                    <Route path="/faq" element={<FAQ />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/blog/:slug" element={<BlogPost />} />
                    <Route path="/careers" element={<Careers />} />
                    <Route path="/request-service" element={<RequestService />} />
                    <Route path="/book-consultation" element={<BookConsultation />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/privacy" element={<Privacy />} />
                    <Route path="/terms" element={<Terms />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
}

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/admin/*" element={<AdminApp />} />
            <Route path="/*" element={<PublicLayout />} />
        </Routes>
    );
}
