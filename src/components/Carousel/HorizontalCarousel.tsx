import React, { useRef, useState, useEffect, useCallback } from 'react';
import classes from './HorizontalCarousel.module.css';

export interface СarouselItems {
    image: string;
    title: string;
    description: string;
}

interface HorizontalCarouselProps {
    items: СarouselItems[];
}

const HorizontalCarousel: React.FC<HorizontalCarouselProps> = ({ items }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isAtStart, setIsAtStart] = useState(true);
    const [isAtEnd, setIsAtEnd] = useState(false);

    // Обновляет видимость оверлеев в зависимости от позиции скролла
    const updateOverlayVisibility = () => {
        const container = containerRef.current;
        if (!container) return;
        const { scrollLeft, scrollWidth, clientWidth } = container;
        const atStart = scrollLeft <= 0;
        const atEnd = scrollLeft + clientWidth >= scrollWidth - 30;
        setIsAtStart(atStart);
        setIsAtEnd(atEnd);
    };

    // Обработчик колесика мыши для горизонтальной прокрутки
    const handleWheel = useCallback((e: WheelEvent) => {
        const container = containerRef.current;
        if (!container) return;
        // Преобразуем вертикальный скролл в горизонтальный
        container.scrollLeft += e.deltaY;
        // Предотвращаем стандартное вертикальное скроллирование
        e.preventDefault();
    }, []);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        updateOverlayVisibility();
        container.addEventListener('scroll', updateOverlayVisibility);
        window.addEventListener('resize', updateOverlayVisibility);
        container.addEventListener('wheel', handleWheel, { passive: false });

        return () => {
            container.removeEventListener('scroll', updateOverlayVisibility);
            window.removeEventListener('resize', updateOverlayVisibility);
            container.removeEventListener('wheel', handleWheel);
        };
    }, [handleWheel]);

    return (
        <div className={classes.carouselBottomWrapper}>
            <div className={classes.carouselWrapper}>
                <div className={`${classes.overlayLeft} ${isAtStart ? classes.hidden : ''}`} />
                <div className={`${classes.overlayRight} ${isAtEnd ? classes.hidden : ''}`} />
                <div className={classes.carouselContainer} ref={containerRef}>
                    <div className={classes.carouselInner}>
                        {items.map((item, index) => (
                            <div key={index} className={classes.carouselItem}>
                                <div style={{ margin: 24 }}>
                                    <div className={classes.imageWrapper}>
                                        <img src={item.image} alt={item.title} />
                                    </div>
                                    <p className={classes.title}>{item.title}</p>
                                    <p className={classes.description}>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HorizontalCarousel;
