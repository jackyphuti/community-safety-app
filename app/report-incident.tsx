import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, Platform } from "react-native";
import { Stack, router } from "expo-router";
import { useState, useEffect } from "react";
import * as Location from "expo-location";
import { trpcClient } from "@/lib/trpc";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ReportIncidentScreen() {
  const [type, setType] = useState<string>("harassment");
  const [description, setDescription] = useState("");
  const [severity, setSeverity] = useState<string>("medium");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        const loc = await Location.getCurrentPositionAsync({});
        setLocation(loc);
      }
    })();
  }, []);

  const incidentTypes = [
    { value: "harassment", label: "Harassment" },
    { value: "assault", label: "Assault" },
    { value: "threat", label: "Threat" },
    { value: "stalking", label: "Stalking" },
    { value: "domestic_violence", label: "Domestic Violence" },
    { value: "suspicious_activity", label: "Suspicious Activity" },
    { value: "other", label: "Other" },
  ];

  const severityLevels = [
    { value: "low", label: "Low" },
    { value: "medium", label: "Medium" },
    { value: "high", label: "High" },
    { value: "critical", label: "Critical" },
  ];

  const handleSubmit = async () => {
    if (!description.trim()) {
      Alert.alert("Error", "Please provide a description");
      return;
    }

    if (!location) {
      Alert.alert("Error", "Location is required");
      return;
    }

    setIsSubmitting(true);
    try {
      await trpcClient.incidents.create.mutate({
        type: type as any,
        description: description.trim(),
        location: {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        },
        isAnonymous,
        severity: severity as any,
      });

      Alert.alert(
        "Report Submitted",
        "Your incident report has been submitted successfully. Authorities will review it.",
        [
          {
            text: "OK",
            onPress: () => router.back(),
          },
        ]
      );
    } catch (error) {
      console.error("Submit error:", error);
      Alert.alert("Error", "Failed to submit report. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Report Incident", headerShown: true }} />
      <SafeAreaView edges={["bottom"]} style={styles.safeArea}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.section}>
            <Text style={styles.label}>Type of Incident *</Text>
            <View style={styles.chipsContainer}>
              {incidentTypes.map((item) => (
                <TouchableOpacity
                  key={item.value}
                  style={[
                    styles.chip,
                    type === item.value && styles.chipActive,
                  ]}
                  onPress={() => setType(item.value)}
                >
                  <Text
                    style={[
                      styles.chipText,
                      type === item.value && styles.chipTextActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Severity Level *</Text>
            <View style={styles.chipsContainer}>
              {severityLevels.map((item) => (
                <TouchableOpacity
                  key={item.value}
                  style={[
                    styles.chip,
                    severity === item.value && styles.chipActive,
                  ]}
                  onPress={() => setSeverity(item.value)}
                >
                  <Text
                    style={[
                      styles.chipText,
                      severity === item.value && styles.chipTextActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Description *</Text>
            <TextInput
              style={styles.textArea}
              placeholder="Describe what happened in detail..."
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.section}>
            <TouchableOpacity
              style={styles.anonymousToggle}
              onPress={() => setIsAnonymous(!isAnonymous)}
            >
              <View
                style={[
                  styles.checkbox,
                  isAnonymous && styles.checkboxActive,
                ]}
              />
              <View style={styles.anonymousText}>
                <Text style={styles.label}>Report Anonymously</Text>
                <Text style={styles.anonymousSubtext}>
                  Your identity will not be shared
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            <Text style={styles.submitButtonText}>
              {isSubmitting ? "Submitting..." : "Submit Report"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    padding: 24,
  },
  section: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A1A",
    marginBottom: 12,
  },
  chipsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  chipActive: {
    backgroundColor: "#E63946",
    borderColor: "#E63946",
  },
  chipText: {
    fontSize: 14,
    color: "#666",
  },
  chipTextActive: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  textArea: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    minHeight: 120,
  },
  anonymousToggle: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    marginRight: 12,
  },
  checkboxActive: {
    backgroundColor: "#E63946",
    borderColor: "#E63946",
  },
  anonymousText: {
    flex: 1,
  },
  anonymousSubtext: {
    fontSize: 12,
    color: "#999",
    marginTop: 2,
  },
  submitButton: {
    backgroundColor: "#E63946",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginBottom: 24,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
