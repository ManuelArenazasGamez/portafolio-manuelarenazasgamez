"use client";
import { useEffect, useRef, useState } from "react";
import { getImgPath } from "@/utils/image";
import Image from "next/image";

const LatestWork = () => {
  // Índice del proyecto en la ventana modal (null = cerrada)
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (openIndex !== null && dialog && !dialog.open) dialog.showModal();
  }, [openIndex]);

  // Datos locales para evitar el fetch y asegurar que cargue al instante
  // Si "problem", "solution" o "result" están vacíos, no se muestran
  const localData = [
    {
      title: "Mantenimiento de Infraestructura TI",
      client: "AutoZone Hub",
      image: "/images/work/work-img-1.jpg",
      problem: "Mantener operativa la infraestructura de cómputo del centro.",
      solution: "Realicé mantenimiento preventivo, optimización de hardware, validación de conectividad y soporte técnico.",
      tools: "Hardware, conectividad, soporte técnico",
      result: "",
    },
    {
      title: "Diseño de Red, VLANs y CCTV PoE",
      client: "Proyecto Independiente",
      image: "/images/work/work-img-2.jpg",
      problem: "Organizar cámaras, puntos de acceso y equipos en una red local segmentada.",
      solution: "Diseñé e implementé la red con segmentación por VLANs, CCTV PoE y APs dedicados.",
      tools: "VLANs, PoE, access points",
      result: "",
    },
    {
      title: "Administración de Redes y Soporte",
      client: "Centro de Cómputo ITM",
      image: "/images/work/work-img-3.jpg",
      problem: "Atender incidencias de conectividad y hardware de usuarios académicos.",
      solution: "Administré redes locales, di mantenimiento a equipos y brindé soporte de primer nivel.",
      tools: "Redes LAN, diagnóstico, hardware",
      result: "",
    },
    {
      title: "Visión Artificial con MediaPipe",
      client: "Desarrollo en Python (OpenCV)",
      image: "/images/work/work-img-4.jpg",
      problem: "",
      solution: "",
      tools: "Python, MediaPipe, OpenCV",
      result: "",
    },
  ];

  const closeModal = () => dialogRef.current?.close();
  const selected = openIndex !== null ? localData[openIndex] : null;

  return (
    <section id="proyectos">
      <div className="bg-softGray">
        <div className="container">
          <div className="py-16 xl:py-32 ">
            <div className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 md:mb-16">
              <h2>Proyectos Destacados</h2>
              <p className="text-xl text-blue-500">( 05 )</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 items-start gap-x-6 gap-y-6 xl:gap-y-12">
              {localData.map((value, index) => {
                return (
                  <div
                    key={value.title}
                    className="group flex flex-col gap-3 xl:gap-6"
                  >
                    <div className="relative">
                      {/* Imagen del proyecto */}
                      <Image
                        src={getImgPath(value.image)}
                        alt={value.title}
                        width={570}
                        height={414}
                        className="rounded-lg w-full h-auto object-cover"
                      />

                      {/* Overlay al pasar el mouse */}
                      <button
                        type="button"
                        tabIndex={-1}
                        aria-hidden="true"
                        onClick={() => setOpenIndex(index)}
                        className="absolute top-0 left-0 cursor-pointer backdrop-blur-xs bg-primary/15 w-full h-full hidden group-hover:flex rounded-lg"
                      >
                        <span className="flex justify-center items-center p-5 w-full h-full">
                          <svg width="65" height="64" viewBox="0 0 65 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="0.333374" width="64" height="64" rx="32" fill="#2563EB" />
                            <path
                              d="M25.6667 25.3333H39M39 25.3333V38.6666M39 25.3333L25.6667 38.6666"
                              stroke="#FFFF"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </button>
                    </div>

                    <div className="flex flex-col gap-0 xl:gap-2">
                      <div className="flex items-center justify-between gap-3">
                        <h5>
                          <button
                            type="button"
                            onClick={() => setOpenIndex(index)}
                            aria-haspopup="dialog"
                            className="cursor-pointer text-left"
                          >
                            {value.title}
                          </button>
                        </h5>
                        <Image
                          src={getImgPath("/images/icon/right-arrow-icon.svg")}
                          alt=""
                          width={30}
                          height={30}
                        />
                      </div>
                      <p className="text-secondary font-medium">Entorno: {value.client}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Ventana modal: se cierra con el botón, con Esc o con clic fuera */}
      <dialog
        ref={dialogRef}
        onClose={() => setOpenIndex(null)}
        onClick={(e) => e.target === e.currentTarget && closeModal()}
        aria-labelledby="project-title"
        className="m-auto w-[95vw] max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-0 backdrop:bg-black/60"
      >
        {selected && (
          <div className="p-5 sm:p-8">
            <Image
              src={getImgPath(selected.image)}
              alt={selected.title}
              width={570}
              height={414}
              className="rounded-lg w-full h-48 sm:h-64 object-cover"
            />
            <h3 id="project-title" className="mt-5 text-2xl font-semibold text-black">
              {selected.title}
            </h3>
            <p className="text-secondary font-medium">Entorno: {selected.client}</p>

            <div className="mt-4 space-y-3 text-gray-700">
              {selected.problem && <p><strong>Problema:</strong> {selected.problem}</p>}
              {selected.solution && <p><strong>Solución:</strong> {selected.solution}</p>}
              <p><strong>Herramientas:</strong> {selected.tools}</p>
              {selected.result && <p><strong>Resultado:</strong> {selected.result}</p>}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={closeModal}
                className="relative overflow-hidden cursor-pointer py-2 px-5 border border-primary rounded-full group"
              >
                <span className="relative z-10 text-base font-medium text-black group-hover:text-white transition-colors duration-300">
                  Cerrar
                </span>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};

export default LatestWork;