import './Button.css';
import { cn } from '@bem-react/classname';
import classNames from 'classnames';
import React, { useState } from 'react';
import { ButtonHTMLAttributes, CSSProperties, forwardRef, ReactNode } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /**
     * Текст на кнопке
     */
    label?: string;
    /**
     * Всплывающая подсказка, появляется при наведении на кнопку
     */
    title?: string;
    /**
     * Дополнительные CSS-классы
     */
    className?: string;
    /**
     * Дополнительные стили
     */
    style?: CSSProperties;
    /**
     * Блокировка кнопки
     */
    disabled?: boolean;
    /**
     * Внешний вид
     * @default "primary"
     */
    view?: 'primary' | 'secondary';
    /**
     * Размер кнопки
     * @default "s"
     */
    size?: 's' | 'm';
    /**
     * Статус кнопки
     * @default "normal"
     */
    status?: 'normal' | 'alert' | 'success' | 'send';
    /**
     * Иконка слева
     */
    iconLeft?: ReactNode;
    /**
     * Иконка справа
     */
    iconRight?: ReactNode;
    /**
     * Действие по клику
     */
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

function ButtonInner(props: ButtonProps, ref: React.ForwardedRef<HTMLButtonElement>) {
    const {
        title,
        label,
        className,
        style,
        disabled,
        view,
        size,
        status,
        iconLeft,
        iconRight,
        onClick,
        ...otherProps
    } = {
        view: 'primary',
        status: 'normal',
        size: 's',
        ...props,
    };
    const IconLeft = iconLeft;
    const IconRight = iconRight;

    const [isMouseDown, setIsMouseDown] = useState(false);

    const cnButton = cn('Button');

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!disabled && onClick) {
            onClick(e);
        }
    };

    const handleMouseDown = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (e.button === 0) {
            setIsMouseDown(true);
        }
    };

    const handleMouseUp = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (e.button === 0) {
            setIsMouseDown(false);
        }
    };

    const handleMouseLeave = () => {
        setIsMouseDown(false);
    };

    return (
        <button
            {...otherProps}
            ref={ref}
            className={classNames(
                cnButton({
                    withoutIcon: !(iconLeft ?? iconRight),
                    status,
                    view,
                    size,
                    activated: isMouseDown,
                }),
                className,
            )}
            style={style}
            disabled={disabled}
            onClick={onClick ? handleClick : undefined}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            title={title}
        >
            <div className={cnButton('Content')}>
                {IconLeft && <div className={cnButton('IconContainer')}>{IconLeft}</div>}
                {label !== undefined && (
                    <span className={classNames(cnButton('Label'))}>{label}</span>
                )}
                {IconRight && <div className={cnButton('IconContainer')}>{IconRight}</div>}
            </div>
        </button>
    );
}

/**
 * Кнопка
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(ButtonInner);
