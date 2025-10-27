import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useEffect } from "react";
import { router } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import { trpc } from "@/lib/trpc";
import { User, FileText, Settings, LogOut, Shield } from "lucide-react-native";

export default function ProfileScreen() {
  const { user, isAuthenticated, logout } = useAuth();
  const incidentsQuery = trpc.incidents.list.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated]);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/login");
        },
      },
    ]);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <User size={48} color="#E63946" />
          </View>
          <Text style={styles.name}>{user?.fullName}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Reports</Text>
          <View style={styles.statsCard}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {incidentsQuery.data?.length || 0}
              </Text>
              <Text style={styles.statLabel}>Total Reports</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {incidentsQuery.data?.filter((i) => i.status === "pending").length || 0}
              </Text>
              <Text style={styles.statLabel}>Pending</Text>
            </View>
          </View>

          {incidentsQuery.data && incidentsQuery.data.length > 0 && (
            <View style={styles.reportsContainer}>
              {incidentsQuery.data.map((incident) => (
                <View key={incident.id} style={styles.reportCard}>
                  <View style={styles.reportHeader}>
                    <View style={styles.reportIconContainer}>
                      <FileText size={20} color="#E63946" />
                    </View>
                    <View style={styles.reportContent}>
                      <Text style={styles.reportType}>
                        {incident.type.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                      </Text>
                      <Text style={styles.reportDate}>
                        {new Date(incident.createdAt).toLocaleDateString()}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.statusBadge,
                        incident.status === "resolved" && styles.statusResolved,
                      ]}
                    >
                      <Text style={styles.statusText}>{incident.status}</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>

          <TouchableOpacity style={styles.menuItem}>
            <Settings size={24} color="#666" />
            <Text style={styles.menuText}>Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuItem, styles.menuItemLast]}
            onPress={handleLogout}
          >
            <LogOut size={24} color="#E63946" />
            <Text style={[styles.menuText, styles.menuTextDanger]}>Logout</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Shield size={32} color="#E63946" />
          <Text style={styles.footerText}>SafeGuard</Text>
          <Text style={styles.footerSubtext}>Your Safety, Our Priority</Text>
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
    alignItems: "center",
    padding: 24,
    paddingTop: 32,
  },
  avatarContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#FFF5F5",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1A1A1A",
  },
  email: {
    fontSize: 16,
    color: "#666",
    marginTop: 4,
  },
  section: {
    padding: 24,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 16,
  },
  statsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    flexDirection: "row",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statValue: {
    fontSize: 32,
    fontWeight: "700",
    color: "#E63946",
  },
  statLabel: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: "#E0E0E0",
  },
  reportsContainer: {
    gap: 12,
  },
  reportCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  reportHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  reportIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#FFF5F5",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  reportContent: {
    flex: 1,
  },
  reportType: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A1A",
  },
  reportDate: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: "#FFF4E6",
  },
  statusResolved: {
    backgroundColor: "#E8F5E9",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#F39C12",
  },
  menuItem: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 12,
  },
  menuItemLast: {
    marginBottom: 0,
  },
  menuText: {
    fontSize: 16,
    color: "#1A1A1A",
  },
  menuTextDanger: {
    color: "#E63946",
  },
  footer: {
    alignItems: "center",
    padding: 24,
    paddingTop: 32,
    paddingBottom: 48,
  },
  footerText: {
    fontSize: 24,
    fontWeight: "700",
    color: "#E63946",
    marginTop: 12,
  },
  footerSubtext: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
});
