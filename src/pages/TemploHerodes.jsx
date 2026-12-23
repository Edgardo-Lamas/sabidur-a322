import { Link } from 'react-router-dom';
import { ArrowLeft, Maximize2 } from 'lucide-react';
import SEO from '../components/SEO';

const TemploHerodes = () => {
    return (
        <div className="flex flex-col" style={{ height: 'calc(100dvh - 80px)', background: '#050301', overflow: 'hidden' }}>
            <SEO
                title="Templo de Herodes en 3D — Arqueología Bíblica"
                description="Recorrido interactivo en 3D del templo que conoció Jesús: doce escenas del Nuevo Testamento, de Zacarías a Pablo, en el lugar donde ocurrieron, y exploración libre de los atrios, el santuario y la Fortaleza Antonia."
                image="/img/templo-herodes-og.jpg"
                url="/esquemas/templo-herodes"
            />

            {/* Barra delgada de navegación contextual */}
            <div style={{
                background: '#0A0805',
                borderBottom: '1px solid rgba(212,175,55,0.12)',
                padding: '7px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                flexShrink: 0,
            }}>
                <Link
                    to="/esquemas"
                    style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#6a5a30', fontSize: '10px', letterSpacing: '1px', textDecoration: 'none' }}
                >
                    <ArrowLeft size={11} />
                    Esquemas
                </Link>

                <span style={{ color: '#D4AF37', fontSize: '10px', letterSpacing: '2.5px', textTransform: 'uppercase' }}>
                    Templo de Herodes<span className="hidden sm:inline"> · S. I d.C.</span>
                </span>

                <a
                    href="/templo-herodes/templo.html"
                    aria-label="Abrir en pantalla completa"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        display: 'flex', alignItems: 'center', gap: '5px',
                        color: '#C8A030', fontSize: '9.5px', letterSpacing: '1.5px',
                        textTransform: 'uppercase', textDecoration: 'none',
                        border: '1px solid rgba(212,175,55,0.22)',
                        padding: '4px 9px', borderRadius: '3px',
                    }}
                >
                    <Maximize2 size={10} />
                    <span className="hidden sm:inline">Pantalla completa</span>
                </a>
            </div>

            {/* iframe — ocupa todo el espacio restante */}
            <iframe
                src="/templo-herodes/templo.html"
                title="Templo de Herodes en 3D — Sabiduría para el Corazón"
                style={{ flex: 1, border: 'none', display: 'block', width: '100%', minHeight: 0 }}
                allow="fullscreen"
            />
        </div>
    );
};

export default TemploHerodes;
