import type { Preview } from '@storybook/react-vite';
import '../src/index.css';
import React from 'react';
import { initialize, mswLoader } from 'msw-storybook-addon';
import { mswHandlers } from './msw-handlers';

initialize({ onUnhandledRequest: 'bypass' });

const preview: Preview = {
  loaders: [mswLoader],
  globalTypes: {
    theme: {
      name: 'Tema',
      description: 'BO (Azul) vs SIMP (Verde)',
      defaultValue: 'bo',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'bo', title: 'BO (Azul)' },
          { value: 'simp', title: 'SIMP (Verde)' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals['theme'] || 'bo';
      return React.createElement(
        'div',
        {
          'data-theme': theme === 'simp' ? 'simp' : undefined,
          className: 'p-4 bg-background min-h-screen',
        },
        React.createElement(Story)
      );
    },
  ],
  parameters: {
    msw: { handlers: mswHandlers },
    layout: 'centered',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: ['0-Tokens', '1-atoms', '2-molecules', '3-organisms', '4-Layouts'],
      },
    },
    a11y: {
      test: 'todo',
    },
  },
};

export default preview;
