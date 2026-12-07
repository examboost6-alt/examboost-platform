import React from 'react';

type BackdropVariant = 'a' | 'b' | 'c' | 'd';

interface HomeSectionBackdropProps {
    variant?: BackdropVariant;
}

const ribbonPaths: Record<
    BackdropVariant,
    {
        primary: string;
        secondary: string;
        contourUpper: string;
        contourLower: string;
    }
> = {
    a: {
        primary: 'M -120 600 C 200 540, 440 210, 800 270 C 1100 320, 1260 155, 1560 105',
        secondary: 'M 260 740 C 560 650, 830 445, 1180 505 C 1330 530, 1440 475, 1550 425',
        contourUpper: 'M -120 535 C 200 475, 440 145, 800 205 C 1100 255, 1260 90, 1560 40',
        contourLower: 'M -120 665 C 200 605, 440 275, 800 335 C 1100 385, 1260 220, 1560 170',
    },
    b: {
        primary: 'M -120 150 C 190 210, 460 500, 820 430 C 1110 375, 1290 545, 1560 610',
        secondary: 'M -80 420 C 240 360, 540 180, 900 235 C 1180 280, 1360 190, 1560 140',
        contourUpper: 'M -120 88 C 190 148, 460 438, 820 368 C 1110 313, 1290 483, 1560 548',
        contourLower: 'M -120 212 C 190 272, 460 562, 820 492 C 1110 437, 1290 607, 1560 672',
    },
    c: {
        primary: 'M -120 470 C 240 310, 580 520, 940 340 C 1190 215, 1380 275, 1560 210',
        secondary: 'M 140 700 C 480 590, 820 660, 1160 520 C 1330 450, 1450 485, 1560 445',
        contourUpper: 'M -120 408 C 240 248, 580 458, 940 278 C 1190 153, 1380 213, 1560 148',
        contourLower: 'M -120 532 C 240 372, 580 582, 940 402 C 1190 277, 1380 337, 1560 272',
    },
    d: {
        primary: 'M -120 260 C 220 350, 520 165, 880 295 C 1170 400, 1350 280, 1560 335',
        secondary: 'M -100 620 C 260 540, 620 675, 980 560 C 1240 480, 1400 540, 1560 495',
        contourUpper: 'M -120 198 C 220 288, 520 103, 880 233 C 1170 338, 1350 218, 1560 273',
        contourLower: 'M -120 322 C 220 412, 520 227, 880 357 C 1170 462, 1350 342, 1560 397',
    },
};

export default function HomeSectionBackdrop({ variant = 'a' }: HomeSectionBackdropProps) {
    const paths = ribbonPaths[variant];

    return (
        <>
            {/* Subtle Architectural Grid Texture (Matches Hero 1:1) */}
            <div
                className="absolute inset-0 pointer-events-none z-0 opacity-75 dark:opacity-20"
                style={{
                    backgroundImage:
                        'linear-gradient(to right, rgba(22, 74, 131, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(22, 74, 131, 0.04) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                    maskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, #000 50%, transparent 100%)',
                    WebkitMaskImage:
                        'radial-gradient(ellipse 85% 75% at 50% 45%, #000 50%, transparent 100%)',
                }}
            />

            {/* Sophisticated Light-Blue Flowing Ribbon Curves & Hairline Contour Lines */}
            <svg
                className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
                viewBox="0 0 1440 760"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                <path
                    d={paths.primary}
                    fill="none"
                    stroke="#E5F3FC"
                    strokeWidth="140"
                    strokeLinecap="round"
                    className="dark:opacity-[0.07]"
                />
                <path
                    d={paths.secondary}
                    fill="none"
                    stroke="#EDF7FD"
                    strokeWidth="105"
                    strokeLinecap="round"
                    className="dark:opacity-[0.05]"
                />
                <path
                    d={paths.contourUpper}
                    fill="none"
                    stroke="#164A83"
                    strokeWidth="1.2"
                    strokeOpacity="0.11"
                />
                <path
                    d={paths.contourLower}
                    fill="none"
                    stroke="#164A83"
                    strokeWidth="1.2"
                    strokeOpacity="0.08"
                />
            </svg>
        </>
    );
}
