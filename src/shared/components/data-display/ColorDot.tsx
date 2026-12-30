import { View } from 'react-native';

interface ColorDotProps {
  color: string;
  size?: number;
}

export const ColorDot = ({ color, size = 12 }: ColorDotProps) => (
  <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color }} />
);
