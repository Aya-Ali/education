import { useRef, useState } from "react";
import vi from '../../assets/screen-capture.webm'
import { Modal } from 'flowbite';
const CHECKPOINTS = [
    { time: 5, message: "Checkpoint at 2s" },
    { time: 12, message: "Checkpoint at 3s" },
    { time: 25, message: "Checkpoint at 4s" }
];

export default function VideoWithCheckpoints() {
    const videoRef = useRef(null);
    const modalELm = useRef(null);
    const [activeCheckpoint, setActiveCheckpoint] = useState(null);
    const [triggered, setTriggered] = useState(new Set());

    const handleTimeUpdate = () => {
        const video = videoRef.current;
        const currentTime = Math.floor(video.currentTime);

        for (const checkpoint of CHECKPOINTS) {
            if (
                currentTime >= checkpoint.time &&
                !triggered.has(checkpoint.time)
            ) {
                video.pause();
                console.log(modalELm);
                
                // const $modalElement= document.querySelector('#default-modal');
                const modal = new Modal(modalELm.current);
                modal.show()
                setActiveCheckpoint(checkpoint);
                setTriggered(prev => new Set(prev).add(checkpoint.time));
                break;
            }
        }
    };

    const closeModal = () => {
        setActiveCheckpoint(null);
        videoRef.current.play();
        const modal = new Modal(modalELm.current);
         modal.hide()
    };

    return (
        <>
            <video
                ref={videoRef}
                controls
                onTimeUpdate={handleTimeUpdate}
                width="600"
            >
                <source src={vi} type="video/mp4" />
            </video>

            {activeCheckpoint && (
                <>
                 
                    <div className="modal">
                        <p>{activeCheckpoint.message}</p>
                        <button onClick={closeModal}>Continue</button>
                    </div>

                </>

            )}


   <div ref={modalELm} id="default-modal" tabindex="-1" aria-hidden="true" class="hidden overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full">
                        <div class="relative p-4 w-full max-w-2xl max-h-full">

                            <div class="relative bg-neutral-primary-soft border border-default rounded-base shadow-sm p-4 md:p-6">

                                <div class="flex items-center justify-between border-b border-default pb-4 md:pb-5">
                                    <h3 class="text-lg font-medium text-heading">
                                        Terms of Service
                                    </h3>
                                    <button type="button" class="text-body bg-transparent hover:bg-neutral-tertiary hover:text-heading rounded-base text-sm w-9 h-9 ms-auto inline-flex justify-center items-center" data-modal-hide="default-modal">
                                        <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 17.94 6M18 18 6.06 6" /></svg>
                                        <span class="sr-only">Close modal</span>
                                    </button>
                                </div>

                                <div class="space-y-4 md:space-y-6 py-4 md:py-6">
                                    <p class="leading-relaxed text-body">
                                        With less than a month to go before the European Union enacts new consumer privacy laws for its citizens, companies around the world are updating their terms of service agreements to comply.
                                    </p>
                                    <p class="leading-relaxed text-body">
                                        The European Union’s General Data Protection Regulation (G.D.P.R.) goes into effect on May 25 and is meant to ensure a common set of data rights in the European Union. It requires organizations to notify users as soon as possible of high-risk data breaches that could personally affect them.
                                    </p>
                                </div>

                                <div class="flex items-center border-t border-default space-x-4 pt-4 md:pt-5">
                                    <button onClick={closeModal} data-modal-hide="default-modal" type="button" class="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">I accept</button>
                                    <button onClick={closeModal} data-modal-hide="default-modal" type="button" class="text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Decline</button>
                                </div>
                            </div>
                        </div>
                    </div>






        </>
    );
}
