import { View, Text } from 'react-native';
import { Button, Input } from '../../components/ui';
import { useAuth } from '../../hooks/useAuth';

export default function Register() {
  const { register } = useAuth();
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text>Register</Text>
      <Input placeholder="Email" />
      <Input placeholder="Password" secureTextEntry />
      <Button title="Register" onPress={() => register()} />
    </View>
  );
}