import React from 'react';

type Certification = {
    year: string;
    title: string;
    issuer: string;
    type: string;
    description: string;
    url?: string; 
};

const CertificationsSec = () => {
    const certifications: Certification[] = [
        {
            year: "2025",
            title: "CARRERA PROFESIONAL: Analista Junior en Ciberseguridad",
            issuer: "Cisco Networking Academy",
            type: "Online",
            description: "Ruta profesional en fundamentos de ciberseguridad y redes, seguridad de endpoints, defensa de redes y gestión de amenazas.",
            url: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fdrive.google.com%2Ffile%2Fd%2F1jfnvpYmlYnhtH-RC6tx3RtcdIFvXcvdq%2Fview%3Fusp%3Dsharing&urlhash=4wdD&mt=3qhVsnp8varp5Rn9haOM3YwsLrby3nzj0u4Hpmq80IWrkTUQiPSxyLq9by5gWtg1m7vjgWUL8BatN6j8a97SY7FSXA1jfIjSRliArlK3G36iZLnq6zIob3Ml7jtXwWPlg0nUUnZzKQ4QDhUdECfFDkdYT6LYGKwzLg34JCvGtlUFmjHPQbHLuGZAbpg3&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BVOlvHEt4SR2kvVqizuUcQA%3D%3D"
        },
        {
            year: "2025",
            title: " CARRERA PROFESIONAL: Técnico en Redes",
            issuer: "Cisco Networking Academy",
            type: "Online",
            description: "Ruta profesional en fundamentos de redes, configuración inicial de dispositivos, direccionamiento, diagnóstico de fallas, soporte y seguridad de red.",
            url: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fdrive.google.com%2Ffile%2Fd%2F1tS_XQaYNSvkbDa7Kqu1W-9QoXsrIuKih%2Fview%3Fusp%3Dsharing&urlhash=pM77&mt=7H2GDvYWnsFHXZPYIRlzovFWRkxNZglvvBSxgv8rmoL8yr0nXOi7UfSKrf_8ON6TPp8J9h0kN7xKSWGmqCARM8IcY5eZ-kGyu2VsSOQZTo_PxQskZj_Lws4zWHmgIkeJtQAyp7gSTfkYrs8Eopt0uY6pi7EeKnGhDnb7nskZAiC9tag&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BVOlvHEt4SR2kvVqizuUcQA%3D%3D"
        }
    ];

    return (
        <section id="certificaciones">
            <div className="py-16 md:py-32">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 md:mb-16">
                        <h2>Certificaciones</h2>
                        <p className="text-xl text-primary">( 04 )</p>
                    </div>

                    <div className="space-y-7 md:space-y-12">
                        {certifications.map((cert, index) => (
                            <div key={index} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 md:gap-4 xl:gap-8 items-start relative">
                                <div>
                                    <h3 className="font-bold mb-2 text-black">{cert.year}</h3>
                                    <h4 className="text-lg font-normal">{cert.title}</h4>
                                </div>

                                <div className="relative">
                                    <div className={`absolute left-[6px] top-3 w-px ${index < certifications.length - 1 ? 'h-[130%] sm:h-full min-h-[120px]' : 'h-30'} bg-softGray`}></div>

                                    <div className="no-print absolute left-0 top-0">
                                        <div className={`w-3.5 h-3.5 rounded-full border-1 bg-white flex items-center justify-center ${index === 0 ? 'border-primary' : 'border-black'}`}>
                                            {index === 0 && (
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="pl-6 lg:pl-7">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xl text-black font-semibold">{cert.issuer}</span>
                                        </div>
                                        <p className="text-base font-normal text-secondary">{cert.type}</p>
                                    </div>
                                </div>

                                <div className="pl-6 sm:pl-0">
                                    <p className="leading-relaxed text-base text-gray-700">{cert.description}</p>
                                    {cert.url && (
                                        <a
                                            href={cert.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-2 inline-block text-primary underline"
                                        >
                                            Ver constancia
                                        </a>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CertificationsSec;