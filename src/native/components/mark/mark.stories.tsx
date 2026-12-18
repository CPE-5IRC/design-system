import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { View } from 'react-native';
import { brand } from '../../../shared/tokens/color.ts';
import { Mark } from './mark.tsx';

const meta = {
  title: 'Natif/Mark',
  component: Mark,
  args: { height: 40 },
  argTypes: { color: { control: 'color' }, dot: { control: 'color' } },
} satisfies Meta<typeof Mark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Slowed: Story = { args: { dot: brand.amber } };

export const Blocked: Story = { args: { dot: brand.red } };

export const OnSignal: Story = {
  args: { color: brand.bitume, dot: '#FFFFFF' },
  decorators: [
    (Story) => (
      <View style={{ backgroundColor: brand.signal, padding: 24, borderRadius: 14 }}>
        <Story />
      </View>
    ),
  ],
};
