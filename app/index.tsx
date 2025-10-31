import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "./global.css";

export default function Index() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-white">
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="text-xl text-blue-600">
          Delyvery App Tec Dispositivos
        </Text>
      </View>
    </SafeAreaView>
  );
}
