import { Layout } from '@consta/uikit/Layout';
import { Tabs, TabsItemDefault } from '@consta/uikit/Tabs';
import { useState } from 'react';
import Buttons from './Buttons';
import MasonsTree from './MasonsTree';
import MyForm from './Form';
import Texts from './Texts';
import { carouselItems } from './Carousel/CarouselItems';
import HorizontalCarousel from './Carousel/HorizontalCarousel';
import Beautiful from './beautiful';
type TabsItemWithNav = TabsItemDefault & { tab?: number };

const getDefaultTabs = (): TabsItemWithNav[] => [
    {
        label: 'Текст',
        tab: 0,
    },
    {
        label: 'Форма',
        tab: 1,
    },
    {
        label: 'Кнопки',
        tab: 2,
    },
    {
        label: 'Схема',
        tab: 3,
    },
    {
        label: 'Витрина',
        tab: 4,
    },
    // {
    //     label: 'Черная страница',
    //     tab: 5,
    // },
    {
        label: 'Красота',
        tab: 6,
    },
];

const MainPage = () => {
    const buttons = getDefaultTabs();
    const [currentTab, setCurrentTabs] = useState<number>(0);

    return (
        <Layout direction="column" style={{ gap: 16 }}>
            <Tabs
                items={buttons}
                value={buttons[currentTab]}
                onChange={(value) => {
                    setCurrentTabs(buttons.indexOf(value));
                }}
                fitMode="scroll"
            />
            {currentTab === 0 && <Texts />}
            {currentTab === 1 && <MyForm />}
            {currentTab === 2 && <Buttons />}
            {currentTab === 3 && <MasonsTree />}
            {currentTab === 4 && <HorizontalCarousel items={carouselItems} />}
            {currentTab === 5 && <Beautiful />}
        </Layout>
    );
};
export default MainPage;
