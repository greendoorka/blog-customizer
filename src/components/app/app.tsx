import { defaultArticleState } from '@/constants/articleProps.ts';
import { clsx } from 'clsx';
import { useState, type CSSProperties } from 'react';

import { ArticleParamsForm } from '@components/article-params-form';

import { Article } from '../article/Article';

import styles from './app.module.scss';

export const App = (): React.JSX.Element => {
  const [state, setState] = useState(defaultArticleState);

  return (
    <main
      className={clsx('index-module__main', styles.main)}
      style={
        {
          '--font-family': state.fontFamilyOption.value,
          '--font-size': state.fontSizeOption.value,
          '--font-color': state.fontColor.value,
          '--container-width': state.contentWidth.value,
          '--bg-color': state.backgroundColor.value,
        } as CSSProperties
      }
    >
      <ArticleParamsForm onChange={setState} />
      <Article />
    </main>
  );
};
