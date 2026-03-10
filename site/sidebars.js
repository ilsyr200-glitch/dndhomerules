// Sidebars: повторяют структуру сайта-образца (только структура)
module.exports = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Classes',
      items: [
        {
          type: 'category',
          label: 'Ranger',
          items: [
            'class/ranger/hunter',
            'class/ranger/beast-master'
          ],
        },
        {
          type: 'category',
          label: 'Fighter',
          items: [
            'class/fighter/champion'
          ],
        }
      ],
    },
    {
      type: 'category',
      label: 'Rules',
      items: [
        'rules/combat',
        'rules/spells'
      ],
    }
  ],
};
