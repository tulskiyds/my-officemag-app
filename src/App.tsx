import { Layout } from '@consta/uikit/Layout';
import React from 'react';
import MainPage from './components/MainPage';
import classes from './App.module.css';
import { Theme, presetGpnDefault } from '@consta/uikit/Theme';

const App: React.FC = () => {
    return (
        <Theme preset={presetGpnDefault}>
            <Layout direction="column" className={classes.app}>
                <MainPage />
            </Layout>
        </Theme>
    );
};

export default App;
