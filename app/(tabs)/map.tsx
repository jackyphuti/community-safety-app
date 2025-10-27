import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useEffect } from "react";
import { router } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import { trpc } from "@/lib/trpc";
import { MapPin, Phone, Clock, Shield } from "lucide-react-native";

export default function MapScreen() {
  const { isAuthenticated } = useAuth();
  const safezonesQuery = trpc.safezones.list.useQuery();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return null;
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "police_station":
        return "#3498DB";
      case "hospital":
        return "#E74C3C";
      case "shelter":
        return "#9B59B6";
      default:
        return "#95A5A6";
    }
  };

  const getTypeIcon = (type: string) => {
    return <Shield size={24} color={getTypeColor(type)} />;
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Safe Zones & Locations</Text>
        <Text style={styles.subtitle}>Find help near you</Text>
      </View>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {safezonesQuery.isLoading && (
          <Text style={styles.loadingText}>Loading safe zones...</Text>
        )}

        {safezonesQuery.data?.map((zone) => (
          <View key={zone.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.iconContainer}>
                {getTypeIcon(zone.type)}
              </View>
              <View style={styles.cardHeaderText}>
                <Text style={styles.cardTitle}>{zone.name}</Text>
                <Text style={styles.cardType}>
                  {zone.type.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                </Text>
              </View>
              {zone.verified && (
                <View style={styles.verifiedBadge}>
                  <Text style={styles.verifiedText}>✓</Text>
                </View>
              )}
            </View>

            <View style={styles.cardContent}>
              <View style={styles.infoRow}>
                <MapPin size={16} color="#666" />
                <Text style={styles.infoText}>{zone.address}</Text>
              </View>

              {zone.phoneNumber && (
                <View style={styles.infoRow}>
                  <Phone size={16} color="#666" />
                  <Text style={styles.infoText}>{zone.phoneNumber}</Text>
                </View>
              )}

              {zone.hours && (
                <View style={styles.infoRow}>
                  <Clock size={16} color="#666" />
                  <Text style={styles.infoText}>{zone.hours}</Text>
                </View>
              )}

              {zone.description && (
                <Text style={styles.description}>{zone.description}</Text>
              )}
            </View>
          </View>
        ))}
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
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1A1A1A",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 4,
  },
  list: {
    flex: 1,
    padding: 24,
    paddingTop: 0,
  },
  loadingText: {
    textAlign: "center",
    color: "#666",
    marginTop: 24,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#F8F9FA",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  cardHeaderText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1A1A1A",
  },
  cardType: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  verifiedBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#27AE60",
    alignItems: "center",
    justifyContent: "center",
  },
  verifiedText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  cardContent: {
    gap: 8,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  infoText: {
    fontSize: 14,
    color: "#666",
    flex: 1,
  },
  description: {
    fontSize: 14,
    color: "#666",
    marginTop: 8,
    lineHeight: 20,
  },
});
