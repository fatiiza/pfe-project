import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export default function LanguageSwitcher() {
    const { i18n } = useTranslation();

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        // Save to local storage is handled automatically by i18next-browser-languagedetector
    };

    return (
        <div className="dropdown ms-3">
            <button
                className="btn btn-outline-light btn-sm dropdown-toggle"
                type="button"
                id="languageDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
            >
                <i className="bi bi-globe me-1"></i>
                {i18n.language === 'fr' ? 'FR' : 'EN'}
            </button>
            <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0" aria-labelledby="languageDropdown">
                <li>
                    <button 
                        className={`dropdown-item ${i18n.language === 'en' ? 'active' : ''}`}
                        onClick={() => changeLanguage('en')}
                    >
                        English
                    </button>
                </li>
                <li>
                    <button 
                        className={`dropdown-item ${i18n.language === 'fr' ? 'active' : ''}`}
                        onClick={() => changeLanguage('fr')}
                    >
                        Français
                    </button>
                </li>
            </ul>
        </div>
    );
}
