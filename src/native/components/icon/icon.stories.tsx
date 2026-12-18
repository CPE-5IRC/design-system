import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { iconNames } from '../../../shared/icons/names.ts';
import { brand } from '../../../shared/tokens/color.ts';
import { Icon } from './icon.tsx';

const meta = {
  title: 'Natif/Icon',
  component: Icon,
  args: { name: 'traffic-light', size: 24 },
  argTypes: {
    name: { control: 'select', options: iconNames },
    color: { control: 'color' },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Labelled: Story = { args: { name: 'roadworks', label: 'Travaux', color: brand.amber } };
