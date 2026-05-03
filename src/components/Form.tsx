import { TextField } from '@consta/uikit/TextField';
import { Text } from '@consta/uikit/Text';
import { Layout } from '@consta/uikit/Layout';
import { Card } from '@consta/uikit/Card';
import { cnMixSpace } from '@consta/uikit/MixSpace';
import React, { useState } from 'react';
import classes from './Form.module.css';
import classNames from 'classnames';
import { Button } from './Common/Button/Button';

interface FormData {
    name: string;
    moodColor: string;
    comment: string;
    radioSelected: boolean;
    checkboxAgreed: boolean;
}

const MyForm = () => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        moodColor: '#0000FF',
        comment: '',
        radioSelected: false,
        checkboxAgreed: false,
    });

    const handleInputChange = (value: string | null, name?: string) => {
        if (name) {
            setFormData((prev) => ({
                ...prev,
                [name]: value || '',
            }));
        }
    };

    const handleCheckboxChange = (checked: boolean) => {
        setFormData((prev) => ({
            ...prev,
            checkboxAgreed: checked,
        }));
    };

    const handleRadioChange = (checked: boolean) => {
        setFormData((prev) => ({
            ...prev,
            radioSelected: checked,
        }));
    };

    const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData((prev) => ({
            ...prev,
            moodColor: e.target.value,
        }));
    };

    const handleSubmit = () => {
        console.log('Отправлены данные:', formData);
    };

    return (
        <Layout
            direction="column"
            style={{
                width: '746px',
                height: '654px',
                margin: '0 auto',
                backgroundColor: 'rgb(222, 221, 228)',
            }}
        >
            <Layout
                className={cnMixSpace({ mT: '3xl', mB: 'xl', mH: '4xl' })}
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                <Text className={classes.indentedText} weight="bold" size="2xl">
                    Заполните поля
                </Text>
                <Text className={classes.indentedText} weight="bold" size="xs">
                    ну пожалуйста
                </Text>
            </Layout>
            <Card className={classes.cardBlock} form="square">
                <Layout direction="column">
                    <Layout direction="column">
                        <Layout>
                            <Layout className={classes.leftPart} />
                            <Text
                                className={classes.indentedText}
                                style={{ margin: '26px 0px 22px 4px' }}
                                weight="medium"
                                size="l"
                            >
                                Основное
                            </Text>
                        </Layout>
                        <Layout className={cnMixSpace({ mB: 'm' })}>
                            <Layout className={classes.leftPart}>
                                <Text
                                    style={{ alignContent: 'top' }}
                                    className={classNames(classes.label, classes.indentedText)}
                                    align="right"
                                    size="xs"
                                >
                                    Имя
                                </Text>
                            </Layout>
                            <TextField
                                className={classes.textField}
                                size="xs"
                                name="name"
                                value={formData.name}
                                onChange={(value) => handleInputChange(value, 'name')}
                                placeholder="по паспорту"
                            />
                        </Layout>
                        <Layout className={cnMixSpace({ mB: 'l' })}>
                            <Layout className={classes.leftPart}>
                                <Text
                                    className={classNames(classes.label, classes.indentedText)}
                                    align="right"
                                    size="xs"
                                >
                                    Цвет вашего настроения
                                </Text>
                            </Layout>
                            <input
                                type="color"
                                value={formData.moodColor}
                                onChange={handleColorChange}
                                className={classes.colorButton}
                            />
                        </Layout>
                    </Layout>

                    <Layout direction="column" className={classes.additionalBlock}>
                        <Layout>
                            <Layout className={classes.leftPart} />
                            <Text
                                className={classes.indentedText}
                                style={{ margin: '20px 0px 20px 4px' }}
                                weight="medium"
                                size="l"
                            >
                                Дополнительное
                            </Text>
                        </Layout>
                        <Layout className={cnMixSpace({ mB: 'l' })}>
                            <Layout className={classes.leftPart}>
                                <Text
                                    className={classNames(
                                        classes.label,
                                        classes.labelComment,
                                        classes.indentedText,
                                    )}
                                    align="right"
                                    size="xs"
                                >
                                    Комментарий
                                </Text>
                            </Layout>
                            <TextField
                                className={classes.textFieldComment}
                                size="xs"
                                name="comment"
                                value={formData.comment}
                                onChange={(value) => handleInputChange(value, 'comment')}
                                type="textarea"
                                rows={3}
                                placeholder="Напишите хоть что-нибудь. Если хотите, конечно."
                            />
                        </Layout>
                    </Layout>

                    <Layout style={{ margin: '20px 0px 18px 0px' }}>
                        <Layout className={classes.leftPart} />
                        <input
                            type="radio"
                            className={classes.radio}
                            checked={formData.radioSelected}
                            disabled
                            onChange={(e) => handleRadioChange(e.target.checked)}
                        />
                        <Text size="xs" style={{ marginLeft: '6px' }}>
                            Ну а тут просто полежит радиобатон
                        </Text>
                    </Layout>

                    <Layout style={{ marginBottom: '18px' }}>
                        <Layout className={classes.leftPart} />
                        <input
                            type="checkbox"
                            className={classes.checkbox}
                            checked={formData.checkboxAgreed}
                            onChange={(e) => handleCheckboxChange(e.target.checked)}
                        />
                        <Text size="xs" style={{ marginLeft: '6px' }}>
                            Соглашаюсь на всё, что бы вы не
                            <br />
                            придумали и осознаю, что это
                            <br />
                            может означать{' '}
                            <a href="https://yandex.ru" target="_blank" rel="noopener noreferrer">
                                что угодно
                            </a>
                        </Text>
                    </Layout>
                </Layout>

                <Layout style={{ justifyContent: 'center', marginBottom: '26px' }}>
                    <Button
                        className={classes.sendButton}
                        onClick={handleSubmit}
                        label="Отправить все мои данные"
                        status="send"
                        view="primary"
                        size="m"
                    />
                </Layout>
            </Card>
        </Layout>
    );
};

export default MyForm;
