import { useEffect, useRef, useState } from "react";
import "./carousel.css";

const Carousel = (children) => {
    const [active, setActive] = useState(0);
    const interval = 5000; // milliseconds
    const timer = useRef(null);
    const slider = useRef(null);

    const play = () => {
        pause(); // avoid stacking intervals
        timer.current = setInterval(() => next(), interval);
    };

    const pause = () => {
        if (timer.current) {
            clearInterval(timer.current);
            timer.current = null;
        }
    };

    const prev = () => {
        pause();
        setActive((prevActive) => (prevActive - 1 + count) % count);
        play();
    };

    const next = () => {
        pause();
        setActive((prevActive) => (prevActive + 1) % count);
        play();
    };

    const goTo = (idx) => {
        pause();
        setActive(idx);
        play();
    };

    useEffect(() => {
        play();
        return () => pause(); // cleanup
    }, [count]);

    return (
        <div className="carousel">
            <div
                className="carousel-slider"
                ref={slider}
            >
                {children}
            </div>

            <div className="carousel-indicators">
                {[...Array(count)].map((_, idx) => (
                    <button
                        type="button"
                        className={`carousel-indicator ${idx === active ? "active" : ""}`}
                        key={idx}
                        onClick={() => goTo(idx)}
                    >
                        {idx + 1}
                    </button>
                ))}
            </div>

            <div className="carousel-navigators">
                <button
                    type="button"
                    className="carousel-navigator prev"
                    onClick={prev}
                >
                    Prev
                </button>
                <button
                    type="button"
                    className="carousel-navigator next"
                    onClick={next}
                >
                    Next
                </button>
            </div>
        </div>
    );
};

const CarouselItem = (children, active = false) => {
    return
    <div
        className={`carousel-item ${active ? "active" : ""}`}
    >
        {children}
    </div>
}

export default Carousel;
