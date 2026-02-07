import React from 'react';
import { useApp } from '../context/AppContext';

interface FooterProps {
    onNavigate: (page: any) => void;
}

export function Footer({ onNavigate }: FooterProps) {
    const { t, footerInfo } = useApp();

    return (
        <footer className="hidden md:block bg-primary text-white py-12 px-4 mt-20">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl mb-4 text-secondary">IRIS CUISINE</h3>
                        <p className="text-white/80 text-sm">
                            {t('gastronomicExcellence')}
                        </p>
                    </div>
                    <div>
                        <h4 className="mb-4">{t('navigation')}</h4>
                        <ul className="space-y-2 text-sm text-white/80">
                            <li><button onClick={() => onNavigate('home')} className="hover:text-secondary transition-colors">{t('home')}</button></li>
                            <li><button onClick={() => onNavigate('menu')} className="hover:text-secondary transition-colors">{t('menu')}</button></li>
                            <li><button onClick={() => onNavigate('reservation')} className="hover:text-secondary transition-colors">{t('reservation')}</button></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="mb-4">{t('information')}</h4>
                        <ul className="space-y-2 text-sm text-white/80">
                            <li>{footerInfo.address}</li>
                            {/* If address contains commas, maybe split it? For now assume raw string */}
                            <li>{footerInfo.phone}</li>
                            <li>{footerInfo.email}</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="mb-4">{t('hours')}</h4>
                        <ul className="space-y-2 text-sm text-white/80">
                            <li>Lundi - Dimanche</li>
                            <li>12h00 - 14h30</li>
                            <li>19h00 - 23h00</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-white/20 pt-8 text-center text-sm text-white/60">
                    <p>&copy; {footerInfo.copyright}</p>
                </div>
            </div>
        </footer>
    );
}
