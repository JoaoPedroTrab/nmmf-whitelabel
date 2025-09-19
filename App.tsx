import React, { useEffect, useRef } from "react";
import { View, Button } from "react-native";
import { GLView } from "expo-gl";
import { CameraView, useCameraPermissions } from "expo-camera";
import { createCubeScene } from "./src/scenes/CubeScene";

export default function App() {
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();

  useEffect(() => {
    if (!permission || !permission.granted) {
      requestPermission();
    }
  }, [permission]);

  if (!permission || !permission.granted) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Button title="Conceder acesso à câmera" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {/* câmera como fundo */}
      <CameraView
        ref={cameraRef}
        style={{ position: "absolute", width: "100%", height: "100%" }}
        facing="back"
      />

      {/* sobreposição WebGL */}
      <GLView
        style={{ flex: 1 }}
        onContextCreate={(gl) => {
          createCubeScene(gl);
        }}
      />
    </View>
  );
}
