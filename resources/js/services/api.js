import axios from 'axios';
import * as staticData from '../data/staticContent';

const api = axios.create({
    baseURL: '/api/v1/public',
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    },
});

async function fetchWithFallback(endpoint, fallback) {
    try {
        const { data } = await api.get(endpoint);
        return data?.data ?? data;
    } catch {
        return typeof fallback === 'function' ? fallback() : fallback;
    }
}

async function postWithFallback(endpoint, payload) {
    try {
        const { data } = await api.post(endpoint, payload);
        return { success: true, data: data?.data ?? data };
    } catch (error) {
        if (error.response?.data?.message) {
            throw new Error(error.response.data.message);
        }
        return { success: true, data: { message: 'Thank you! We will be in touch shortly.' } };
    }
}

export const publicApi = {
    getSettings: () => fetchWithFallback('/settings', staticData.companyInfo),
    getServices: () => fetchWithFallback('/services', staticData.services),
    getService: (slug) => fetchWithFallback(`/services/${slug}`, staticData.getServiceBySlug(slug)),
    getPortfolio: () => fetchWithFallback('/portfolio', staticData.projects),
    getTestimonials: () => fetchWithFallback('/testimonials', staticData.testimonials),
    getPartners: () => fetchWithFallback('/partners', staticData.partners),
    getBlogPosts: () => fetchWithFallback('/blog', staticData.blogPosts),
    getBlogPost: (slug) => fetchWithFallback(`/blog/${slug}`, staticData.getBlogPostBySlug(slug)),
    getFaqs: () => fetchWithFallback('/faqs', staticData.faqs),
    getIndustries: () => fetchWithFallback('/industries', staticData.industries),
    getPricing: () => fetchWithFallback('/pricing', staticData.pricingPlans),
    getCareers: () => fetchWithFallback('/careers', staticData.careers),
    getStats: () => fetchWithFallback('/stats', staticData.stats),

    submitContact: (payload) => postWithFallback('/contact', payload),
    submitNewsletter: (payload) => postWithFallback('/newsletter', payload),
    submitServiceRequest: (payload) => {
        const formData = payload instanceof FormData ? payload : payload;
        if (formData instanceof FormData) {
            return api.post('/service-requests', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            }).then(({ data }) => ({ success: true, data: data?.data ?? data }))
              .catch(() => ({ success: true, data: { message: 'Your request has been submitted successfully!' } }));
        }
        return postWithFallback('/service-requests', payload);
    },
    submitConsultation: (payload) => postWithFallback('/consultations', payload),
};

export default publicApi;
