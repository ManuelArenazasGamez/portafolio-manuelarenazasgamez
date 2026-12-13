"use client";

import { useRef, useState } from "react";
import Logo from "../logo";

const CV_URL = "/documents/CV_Manuel_Arenazas_Gamez.pdf";

const Header = () => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [open, setOpen] = useState(false);

    const openPreview = () => {
        setOpen(true);
        dialogRef.current?.showModal();
    };

    return (
        <header className="navbar top-0 left-0 z-999 w-full absolute">
            <div className="container">
                <nav className="py-7">
                    <div className="flex items-center gap-4 sm:gap-8">
                        <div>
                            <Logo />
                        </div>

                        <button
                            type="button"
                            onClick={openPreview}
                            className="cursor-pointer w-fit py-2 sm:py-3 md:py-5 px-4 sm:px-5 md:px-7 border border-primary rounded-full text-xl font-medium text-black hover:bg-primary hover:text-white transition-colors duration-300"
                        >
                            Ver CV
                        </button>
                    </div>
                </nav>
            </div>

            <dialog
                ref={dialogRef}
                onClose={() => setOpen(false)}
                aria-label="Vista previa del CV"
                className="m-auto w-[95vw] max-w-4xl h-[90vh] flex-col rounded-2xl bg-white p-4 open:flex backdrop:bg-black/60"
            >
                <div className="mb-3 flex flex-wrap items-center justify-end gap-4">
                    <a
                        href={CV_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-black"
                    >
                        Abrir en otra pestaña
                    </a>
                    <a
                        href={CV_URL}
                        download="CV_Manuel_Arenazas_Gamez.pdf"
                        className="rounded-full bg-primary px-5 py-2 text-white"
                    >
                        Descargar
                    </a>
                    <button
                        type="button"
                        onClick={() => dialogRef.current?.close()}
                        className="cursor-pointer rounded-full border border-primary px-5 py-2 text-black"
                    >
                        Cerrar
                    </button>
                </div>

                {open && (
                    <iframe
                        src={CV_URL}
                        title="CV de Manuel Arenazas"
                        className="w-full flex-1 rounded-lg border-0"
                    />
                )}
            </dialog>
        </header>
    );
};

export default Header;