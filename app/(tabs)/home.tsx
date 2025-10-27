import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Platform, Linking } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import { ShieldAlert, AlertCircle, FileText, MessageCircle, Phone } from "lucide-react-native";
import { useEffect, useState } from "react";
import * as Location from "expo-location";
import * as Haptics from "expo-haptics";
import { trpcClient } from "@/lib/trpc";

export default function HomeScreen() {
  const { user, isAuthenticated } = useAuth();
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        console.log("Location permission denied");
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      setLocation(loc);
    })();
  }, [isAuthenticated]);

  const handleEmergencyAlert = async () => {
    if (Platform.OS !== "web") {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }

    Alert.alert(
      "Emergency Alert",
      "This will send an alert to emergency services and your emergency contacts. Are you in immediate danger?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Send Alert",
          style: "destructive",
          onPress: async () => {
            setIsEmergencyActive(true);
            try {
              const currentLocation = location || await Location.getCurrentPositionAsync({});
              
              await trpcClient.emergency.alert.mutate({
                location: {
                  latitude: currentLocation.coords.latitude,
                  longitude: currentLocation.coords.longitude,
                },
                message: "Emergency alert triggered",
              });

              if (Platform.OS !== "web") {
                await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              }

              Alert.alert(
                "Alert Sent",
                "Emergency services have been notified. Help is on the way. Stay safe!",
                [
                  {
                    text: "OK",
                    onPress: () => setIsEmergencyActive(false),
                  },
                ]
              );
            } catch (error) {
              console.error("Emergency alert error:", error);
              Alert.alert("Error", "Failed to send emergency alert. Please call emergency services directly.");
              setIsEmergencyActive(false);
            }
          },
        },
      ]
    );
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Hello, {user?.fullName || "User"}</Text>
          <Text style={styles.subgreeting}>Stay safe today</Text>
        </View>

        <View style={styles.emergencySection}>
          <TouchableOpacity
            style={[styles.panicButton, isEmergencyActive && styles.panicButtonActive]}
            onPress={handleEmergencyAlert}
            disabled={isEmergencyActive}
          >
            <ShieldAlert size={48} color="#FFFFFF" />
            <Text style={styles.panicButtonText}>
              {isEmergencyActive ? "Alert Sent" : "Emergency Alert"}
            </Text>
            <Text style={styles.panicButtonSubtext}>
              {isEmergencyActive ? "Help is on the way" : "Tap to alert emergency services"}
            </Text>
          </TouchableOpacity>

          <View style={styles.emergencyInfo}>
            <AlertCircle size={20} color="#E63946" />
            <Text style={styles.emergencyInfoText}>
              Only use in real emergencies
            </Text>
          </View>
        </View>

        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => router.push("/report-incident")}
          >
            <View style={styles.actionIconContainer}>
              <FileText size={24} color="#E63946" />
            </View>
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>Report Incident</Text>
              <Text style={styles.actionDescription}>
                Document and report a safety incident
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => Linking.openURL("tel:10111")}
          >
            <View style={styles.actionIconContainer}>
              <Phone size={24} color="#E63946" />
            </View>
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>Call SAPS (10111)</Text>
              <Text style={styles.actionDescription}>
                Direct line to South African Police Service
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  header: {
    padding: 24,
    paddingTop: 16,
  },
  greeting: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1A1A1A",
  },
  subgreeting: {
    fontSize: 16,
    color: "#666",
    marginTop: 4,
  },
  emergencySection: {
    padding: 24,
    paddingTop: 0,
  },
  panicButton: {
    backgroundColor: "#E63946",
    borderRadius: 24,
    padding: 32,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  panicButtonActive: {
    backgroundColor: "#27AE60",
  },
  panicButtonText: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFFFFF",
    marginTop: 16,
  },
  panicButtonSubtext: {
    fontSize: 14,
    color: "#FFFFFF",
    marginTop: 4,
    opacity: 0.9,
  },
  emergencyInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
    gap: 8,
  },
  emergencyInfoText: {
    fontSize: 14,
    color: "#E63946",
    fontWeight: "500",
  },
  quickActions: {
    padding: 24,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 16,
  },
  actionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#FFF5F5",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A1A",
    marginBottom: 4,
  },
  actionDescription: {
    fontSize: 14,
    color: "#666",
  },
});
