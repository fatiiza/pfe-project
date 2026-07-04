import { useEffect } from 'react';

export default function SEO({ title, description, keywords }) {
    const siteName = 'Infinity Business Solutions';
    const fullTitle = title ? `${title} | ${siteName}` : siteName;

    useEffect(() => {
        document.title = fullTitle;

        const setMeta = (name, content) => {
            if (!content) return;
            let el = document.querySelector(`meta[name="${name}"]`);
            if (!el) {
                el = document.createElement('meta');
                el.name = name;
                document.head.appendChild(el);
            }
            el.content = content;
        };

        setMeta('description', description);
        setMeta('keywords', keywords);

        let ogTitle = document.querySelector('meta[property="og:title"]');
        if (!ogTitle) {
            ogTitle = document.createElement('meta');
            ogTitle.setAttribute('property', 'og:title');
            document.head.appendChild(ogTitle);
        }
        ogTitle.content = fullTitle;
    }, [fullTitle, description, keywords]);

    return null;
}
