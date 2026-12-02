// The viewport tool is Storybook core (no addon): the project's three reference widths, as DESIGN.md renders them (375, 768, 1440).
export default {
  parameters: {
    layout: 'padded',
    viewport: {
      options: {
        w375: { name: 'Mobile 375', styles: { width: '375px', height: '812px' }, type: 'mobile' },
        w768: { name: 'Tablet 768', styles: { width: '768px', height: '1024px' }, type: 'tablet' },
        w1440: { name: 'Desktop 1440', styles: { width: '1440px', height: '900px' }, type: 'desktop' },
      },
    },
  },
};
