import { CaretRightOutlined } from '@ant-design/icons';
import { Layout } from '@consta/uikit/Layout';
import editIcon from '../assets/icons/edit.png';
import { IconDelete } from '../assets/icons/IconDelete';
import { IconDownload } from '../assets/icons/IconDownload';
import { IconPrint } from '../assets/icons/IconPrint';
import { IconUploadExcel } from '../assets/icons/IconUploadExcel';
import { Button } from './Common/Button/Button';

const Buttons = () => {
    const handleButtonClick = (index: number) => {
        console.log(index);
    };

    return (
        <Layout direction="column" style={{ gap: '16px' }}>
            <Layout style={{ gap: '16px' }}>
                <Button
                    onClick={() => handleButtonClick(0)}
                    label="Просмотреть"
                    status="alert"
                    view="primary"
                />
                <Button
                    onClick={() => handleButtonClick(1)}
                    label="Просмотреть"
                    status="success"
                    view="primary"
                />
                <Button
                    onClick={() => handleButtonClick(2)}
                    label="Просмотреть"
                    status="normal"
                    view="primary"
                />
                <Button
                    onClick={() => handleButtonClick(3)}
                    label="Просмотреть"
                    status="alert"
                    view="secondary"
                />
                <Button
                    onClick={() => handleButtonClick(4)}
                    label="Просмотреть"
                    status="success"
                    view="secondary"
                />
                <Button
                    onClick={() => handleButtonClick(10)}
                    label="Просмотреть"
                    status="normal"
                    view="primary"
                    iconRight={<CaretRightOutlined style={{ color: 'rgb(220, 36, 31)' }} />}
                />
            </Layout>
            <Layout style={{ gap: '16px' }}>
                <Button
                    onClick={() => handleButtonClick(0)}
                    label="Просмотреть"
                    status="alert"
                    view="primary"
                    disabled
                />
                <Button
                    onClick={() => handleButtonClick(1)}
                    label="Просмотреть"
                    status="success"
                    view="primary"
                    disabled
                />
                <Button
                    onClick={() => handleButtonClick(2)}
                    label="Просмотреть"
                    status="normal"
                    view="primary"
                    disabled
                />
                <Button
                    onClick={() => handleButtonClick(3)}
                    label="Просмотреть"
                    status="alert"
                    view="secondary"
                    disabled
                />
                <Button
                    onClick={() => handleButtonClick(4)}
                    label="Просмотреть"
                    status="success"
                    view="secondary"
                    disabled
                />
                <Button
                    onClick={() => handleButtonClick(10)}
                    label="Просмотреть"
                    status="normal"
                    view="primary"
                    iconRight={<CaretRightOutlined />}
                    disabled
                />
            </Layout>
            <Layout style={{ gap: '16px' }}>
                <Button
                    onClick={() => handleButtonClick(5)}
                    label="Редактировать"
                    status="normal"
                    view="secondary"
                    iconLeft={<img src={editIcon} alt="edit" />}
                />
                <Button
                    onClick={() => handleButtonClick(6)}
                    label="Выгрузить в Excel"
                    status="normal"
                    view="secondary"
                    iconLeft={<IconUploadExcel />}
                />
                <Button
                    onClick={() => handleButtonClick(7)}
                    label="Удалить список"
                    status="normal"
                    view="secondary"
                    iconLeft={<IconDelete />}
                />
                <Button
                    onClick={() => handleButtonClick(8)}
                    label="Распечатать"
                    status="normal"
                    view="secondary"
                    iconLeft={<IconPrint />}
                />
                <Button
                    onClick={() => handleButtonClick(9)}
                    label="Загрузить из файла"
                    status="normal"
                    view="secondary"
                    iconLeft={<IconDownload />}
                />
            </Layout>
        </Layout>
    );
};
export default Buttons;
