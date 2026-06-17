import { useState } from "react";
import { Text, View, Pressable } from "react-native";
import axios from "axios";

export default function Index() {
  const [message, setMessage] = useState<string | null>(null);
  const handleSubmit = async () => {
    try {
      const res = await axios.get(`${process.env.EXPO_PUBLIC_BACKEND_URL}/`, {
        withCredentials: true,
      });
      console.log(res);
      const data = res?.data?.message;
      setMessage(data);
    } catch (error) {
      console.log("[ERROR]: ", error);
    }
  };
  return (
    <View className="flex-1 flex-col gap-5 justify-center items-center">
      <Text>welcome to the home screen</Text>
      <Pressable
        className="bg-black text-white p-2 rounded"
        onPress={handleSubmit}
      >
        <Text className="text-white">Ping Backend</Text>
      </Pressable>
      {message && (
        <View>
          <Text>{message}</Text>
        </View>
      )}
    </View>
  );
}
