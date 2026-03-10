import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '763'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '546'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'ced'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', '099'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '96e'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '9bc'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '5b7'),
    exact: true
  },
  {
    path: '/',
    component: ComponentCreator('/', 'a9b'),
    routes: [
      {
        path: '/',
        component: ComponentCreator('/', '134'),
        exact: true
      },
      {
        path: '/all-rules',
        component: ComponentCreator('/all-rules', '5c1'),
        exact: true
      },
      {
        path: '/class/fighter/champion',
        component: ComponentCreator('/class/fighter/champion', '61a'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/class/ranger/beast-master',
        component: ComponentCreator('/class/ranger/beast-master', 'cf3'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/class/ranger/hunter',
        component: ComponentCreator('/class/ranger/hunter', 'd97'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/rules/combat',
        component: ComponentCreator('/rules/combat', 'efe'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/rules/healing-death',
        component: ComponentCreator('/rules/healing-death', '584'),
        exact: true
      },
      {
        path: '/rules/intoxication',
        component: ComponentCreator('/rules/intoxication', '7a8'),
        exact: true
      },
      {
        path: '/rules/spells',
        component: ComponentCreator('/rules/spells', '497'),
        exact: true,
        sidebar: "tutorialSidebar"
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
