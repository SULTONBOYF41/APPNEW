import { View, Text } from 'react-native';
import { Button, Input } from '../../components/ui';
import { useAuth } from '../../hooks/useAuth';

export default function Login() {
  const { login } = useAuth();
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text>Login</Text>
      <Input placeholder="Email" />
      <Input placeholder="Password" secureTextEntry />
      <Button title="Log In" onPress={() => login()} />
    </View>
  );
}