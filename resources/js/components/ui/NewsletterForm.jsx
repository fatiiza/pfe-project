import { useState } from 'react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { publicApi } from '../../services/api';

export default function NewsletterForm({ dark = false }) {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email) return;

        setLoading(true);
        try {
            const result = await publicApi.submitNewsletter({ email });
            toast.success(result.data?.message || 'Successfully subscribed!');
            setEmail('');
        } catch (err) {
            toast.error(err.message || 'Subscription failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.form
            onSubmit={handleSubmit}
            className="d-flex flex-column flex-sm-row gap-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            <input
                type="email"
                className={`form-control ${dark ? 'bg-dark text-white border-secondary' : ''}`}
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <button type="submit" className="btn btn-ibs-primary text-nowrap" disabled={loading}>
                {loading ? 'Subscribing...' : 'Subscribe'}
            </button>
        </motion.form>
    );
}
