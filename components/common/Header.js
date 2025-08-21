import { View, Text } from 'react-native';
import { colors } from '../../constants/colors';

export function Header({ title }) {
  return (
    <View
      style={{
        backgroundColor: colors.primary,
        padding: 16,
        alignItems: 'center',
      }}
    >
      <Text style={{ color: '#fff', fontSize: 20, fontWeight: 'bold' }}>{title}</Text>
    </View>
  );
}