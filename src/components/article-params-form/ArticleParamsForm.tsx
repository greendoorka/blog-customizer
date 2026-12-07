import {
  fontSizeOptions,
  fontFamilyOptions,
  fontColors,
  backgroundColors,
  contentWidthArr,
  defaultArticleState,
  type ArticleStateType,
} from '@/constants/articleProps';
import { RadioGroup } from '@/ui/radio-group';
import { Select } from '@/ui/select';
import { useOutsideClickClose } from '@/ui/select/hooks/useOutsideClickClose';
import { Separator } from '@/ui/separator';
import { Text } from '@/ui/text';
import { clsx } from 'clsx';
import { useRef, useState } from 'react';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProp = { onChange: (newState: ArticleStateType) => void };

export const ArticleParamsForm = ({
  onChange,
}: ArticleParamsFormProp): React.JSX.Element => {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState(defaultArticleState.fontSizeOption);
  const [font, setFont] = useState(defaultArticleState.fontFamilyOption);
  const [fontColor, setFontColor] = useState(defaultArticleState.fontColor);
  const [bgColor, setBgColor] = useState(defaultArticleState.backgroundColor);
  const [width, setWidth] = useState(defaultArticleState.contentWidth);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const asideStyle = clsx({
    [styles.container]: true,
    [styles.container_open]: open,
  });
  useOutsideClickClose({
    isOpen: open,
    rootRef,
    onChange: () => setOpen(!open),
  });
  return (
    <div ref={rootRef}>
      <ArrowButton isOpen={open} onClick={() => setOpen(!open)} />
      <aside className={asideStyle}>
        <form
          className={styles.form}
          onSubmit={(e) => {
            e.preventDefault();
            onChange({
              fontFamilyOption: font,
              fontColor,
              backgroundColor: bgColor,
              contentWidth: width,
              fontSizeOption: size,
            });
            setOpen(!open);
          }}
          onReset={(e) => {
            e.preventDefault();
            onChange(defaultArticleState);
            setSize(defaultArticleState.fontSizeOption);
            setFont(defaultArticleState.fontFamilyOption);
            setFontColor(defaultArticleState.fontColor);
            setBgColor(defaultArticleState.backgroundColor);
            setWidth(defaultArticleState.contentWidth);
          }}
        >
          <Text as="h2" size={31} weight={800} uppercase>
            Задайте параметры
          </Text>
          <Select
            title="Шрифт"
            selected={font}
            options={fontFamilyOptions}
            onChange={setFont}
          ></Select>
          <RadioGroup
            title="размер шрифта"
            name="radio"
            options={fontSizeOptions}
            selected={size}
            onChange={setSize}
          ></RadioGroup>
          <Select
            title="цвет шрифта"
            selected={fontColor}
            options={fontColors}
            onChange={setFontColor}
          ></Select>
          <Separator></Separator>
          <Select
            title="цвет фона"
            selected={bgColor}
            options={backgroundColors}
            onChange={setBgColor}
          ></Select>
          <Select
            title="ширина контента"
            selected={width}
            options={contentWidthArr}
            onChange={setWidth}
          ></Select>
          <div className={styles.bottomContainer}>
            <Button title="Сбросить" htmlType="reset" type="clear" />
            <Button title="Применить" htmlType="submit" type="apply" />
          </div>
        </form>
      </aside>
    </div>
  );
};
