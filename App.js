import React, { useState, useEffect, use } from "react";
import { View, TouchableOpacity, Text, StyleSheet, Dimensiors } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

const { width, height } = Dimensions.get("window");

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameOver, setGameOver] = useState(false);
  const [targets, setTargets] = useState(generateTargets(3));


  // Cronometro de 30s
  useEffect(() => {
    if (gameover) return;
    if (timeLeft <= 0) {
      setGameOver(true);
      return;
    }
    const t = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, gameOver]);

  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={{ marginBottom: 10, textAlign: "center" }}>
          Precisamos da permissão para acessar a câmera.
        </Text>
        <TouchableOpacity onPress={requestPermission} style={styles.button}>
          <Text style={{color: "#FFFFFF"}}>Conceder permissão</Text>
        </TouchableOpacity>
      </View>
    );
  }

  function generateTargets(num: number) {
    return Array.from({ length: num }).map((_, i) => ({
      id: i,
      x: Math.random() * (width - 80),
      y: Math.random() * (height - 200) + 100,
    }));
  }

  function handleHit(id: number) {
    if (gameOver) return;
    setScore((s) => s + 1);
    setTargets((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, x: Math.random() * (width - 80), y: Math.random() * (height - 200) + 100 }
          : t
      )
    );
  }

  function restartGame() {
    setScore(0);
    setTimeLeft(30);
    setGameOver(false);
    setTargets(generateTargets(3));
  }

  return (
    <View style={{ flex: 1}}>
      <CameraView style={{ flex: 1 }} facing="back">
      <View style={StyleSheet.absoluteFill}>
        <View style={styles.topbar}>
          <Text style={styles.text}>Pontuação: {score}</Text>
          <Text style={styles.text}>Tempo: {timeLeft}s</Text>
        </View>

        {!gameOver && 
          targets.map((target) => (
            <TouchableOpacity
              key={target.id}
              style={[styles.target, { top: target.y, left: target.x }]}
              onPress={() => handleHit(target.id)}
            />
          ))
        }

        {gameOver && (
          <View style={styles.center}>
            <Text style={styles.gameOver}>Fim de Jogo!</Text>
            <Text style={styles.text}>Pontuação Final: {score}</Text>
            <TouchableOpacity onPress={restartGame} style={styles.button}>
              <Text style={{color: "#FFFFFF"}}>Jogar novamente</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  center : { flex: 1, alignItems: "center", justifyContent: "center" },
  button: {
    backgroundColor: "#e74c3c",
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
    marginTop: 40,
  },
  text: { fontSize: 20, fontWeight: "bold", color: "yellow" },
  target: {
    position: "absolute",
    width: 80,
    height: 80,
    backgroundColor: "red",
    borderRadius: 8,
  },
  gameOver: { fontSize: 28, fontWeight: "bold", color: "red", marginBottom: 15 },
});