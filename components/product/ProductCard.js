import { View, Text } from 'react-native';
import { colors } from '../../constants/colors';

export function Card({ children }) {
  return (
    <View
      style={{
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 8,
        marginVertical: 8,
        shadowColor: colors.shadow,
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
      }}
    >
      {children}
    </View>
  );
}