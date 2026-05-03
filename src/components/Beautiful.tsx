import { Layout } from '@consta/uikit/Layout';
import { Button } from './Common/Button/Button';
import classes from './Beautiful.module.css';

const Beautiful = () => {
    const handleButtonClick = () => {
        console.log('Button clicked');
    };

    return (
        <Layout direction="column" style={{ gap: '16px', alignItems: 'center' }}>
            <Button
                className={classes.button}
                onClick={handleButtonClick}
                label="Кнопка"
                status="normal"
                view="primary"
            />
        </Layout>
    );
};
export default Beautiful;
