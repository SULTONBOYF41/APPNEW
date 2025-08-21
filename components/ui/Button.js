import { TouchableOpacity, Text } from 'react-native';
import { colors } from '../../constants/colors';

export function Button({ title, onPress }) {
  return (
    <TouchableOpacity
      style={{
        backgroundColor: colors.primary,
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
      }}
      onPress={onPress}
    >
      <Text style={{ color: '#fff', fontSize: 16 }}>{title}</Text>
    </TouchableOpacity>
  );
}