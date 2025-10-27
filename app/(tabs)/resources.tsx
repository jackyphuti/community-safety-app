import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useEffect } from "react";
import { router } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import { trpc } from "@/lib/trpc";
import { Phone, Globe, Clock, AlertCircle } from "lucide-react-native";

export default function ResourcesScreen() {
  const { isAuthenticated } = useAuth();
  const resourcesQuery = trpc.resources.list.useQuery();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return null;
  }

  const emergencyResources = resourcesQuery.data?.filter((r) => r.isEmergency) || [];
  const otherResources = resourcesQuery.data?.filter((r) => !r.isEmergency) || [];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Resources & Help</Text>
        <Text style={styles.subtitle}>Get support when you need it</Text>
      </View>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {emergencyResources.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <AlertCircle size={20} color="#E63946" />
              <Text style={styles.sectionTitle}>Emergency Contacts</Text>
            </View>
            {emergencyResources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} isEmergency />
            ))}
          </>
        )}

        {otherResources.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Support Services</Text>
            </View>
            {otherResources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
}

function ResourceCard({
  resource,
  isEmergency = false,
}: {
  resource: any;
  isEmergency?: boolean;
}) {
  return (
    <View style={[styles.card, isEmergency && styles.cardEmergency]}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{resource.title}</Text>
        {isEmergency && (
          <View style={styles.emergencyBadge}>
            <Text style={styles.emergencyBadgeText}>24/7</Text>
          </View>
        )}
      </View>

      <Text style={styles.description}>{resource.description}</Text>

      <View style={styles.details}>
        {resource.phoneNumber && (
          <TouchableOpacity
            style={styles.detailRow}
            onPress={() => Linking.openURL(`tel:${resource.phoneNumber}`)}
          >
            <Phone size={16} color="#E63946" />
            <Text style={styles.detailTextLink}>{resource.phoneNumber}</Text>
          </TouchableOpacity>
        )}

        {resource.website && (
          <TouchableOpacity
            style={styles.detailRow}
            onPress={() => Linking.openURL(resource.website)}
          >
            <Globe size={16} color="#E63946" />
            <Text style={styles.detailTextLink} numberOfLines={1}>
              {resource.website.replace(/^https?:\/\//, "")}
            </Text>
          </TouchableOpacity>
        )}

        {resource.availableHours && (
          <View style={styles.detailRow}>
            <Clock size={16} color="#666" />
            <Text style={styles.detailText}>{resource.availableHours}</Text>
          </View>
        )}
      </View>

      {resource.language && resource.language.length > 0 && (
        <View style={styles.languages}>
          {resource.language.map((lang: string, index: number) => (
            <View key={index} style={styles.languageChip}>
              <Text style={styles.languageText}>{lang}</Text>
            </View>
          ))}
        </View>
      )}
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
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1A1A1A",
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
  cardEmergency: {
    borderLeftWidth: 4,
    borderLeftColor: "#E63946",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1A1A1A",
    flex: 1,
  },
  emergencyBadge: {
    backgroundColor: "#E63946",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  emergencyBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  description: {
    fontSize: 14,
    color: "#666",
    marginBottom: 12,
    lineHeight: 20,
  },
  details: {
    gap: 8,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  detailText: {
    fontSize: 14,
    color: "#666",
    flex: 1,
  },
  detailTextLink: {
    fontSize: 14,
    color: "#E63946",
    fontWeight: "500",
    flex: 1,
  },
  languages: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  languageChip: {
    backgroundColor: "#F8F9FA",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  languageText: {
    fontSize: 12,
    color: "#666",
  },
});
