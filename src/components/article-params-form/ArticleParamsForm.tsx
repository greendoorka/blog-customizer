import {
  fontSizeOptions,
  fontFamilyOptions,
  fontColors,
  backgroundColors,
  contentWidthArr,
  defaultArticleState,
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

import type { OptionType } from '@/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';

export const ArticleParamsForm = (): React.JSX.Element => {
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
  function changeSize(size: OptionType): void {
    setSize(size);
  }
  function changeFont(font: OptionType): void {
    setFont(font);
  }
  function changeFontColor(color: OptionType): void {
    setFontColor(color);
  }
  function changeBgColor(color: OptionType): void {
    setBgColor(color);
  }
  function changeWidth(width: OptionType): void {
    setWidth(width);
  }
  useOutsideClickClose({
    isOpen: open,
    rootRef,
    onChange: () => setOpen(!open),
  });

  return (
    <div ref={rootRef}>
      <ArrowButton isOpen={open} onClick={() => setOpen(!open)} />
      <aside className={asideStyle}>
        <form className={styles.form}>
          <Text as="h2" size={31} weight={800} uppercase>
            Задайте параметры
          </Text>
          <Select
            title="Шрифт"
            selected={font}
            options={fontFamilyOptions}
            onChange={changeFont}
          ></Select>
          <RadioGroup
            title="размер шрифта"
            name="size"
            options={fontSizeOptions}
            selected={size}
            onChange={changeSize}
          ></RadioGroup>
          <Select
            title="цвет шрифта"
            selected={fontColor}
            options={fontColors}
            onChange={changeFontColor}
          ></Select>
          <Separator></Separator>
          <Select
            title="цвет фона"
            selected={bgColor}
            options={backgroundColors}
            onChange={changeBgColor}
          ></Select>
          <Select
            title="ширина контента"
            selected={width}
            options={contentWidthArr}
            onChange={changeWidth}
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
