import React from "react";
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Product Details</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="heart-outline" size={24} color="#111827" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Video Placeholder */}
        <View style={styles.videoContainer}>
          <Image 
            source={{ uri: "https://images.unsplash.com/photo-1571501478200-84b5fc2521ac?q=80&w=800&auto=format&fit=crop" }} 
            style={styles.productImage} 
          />
          <TouchableOpacity style={styles.playButtonOverlay}>
            <Ionicons name="play-circle" size={64} color="#FFFFFF" />
            <Text style={styles.videoText}>Watch Video</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>Grocery (ID: {id})</Text>
          </View>
          
          <Text style={styles.title}>Fresh Organic Bananas</Text>
          
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={16} color="#FBBF24" />
            <Ionicons name="star" size={16} color="#FBBF24" />
            <Ionicons name="star" size={16} color="#FBBF24" />
            <Ionicons name="star" size={16} color="#FBBF24" />
            <Ionicons name="star-half" size={16} color="#FBBF24" />
            <Text style={styles.ratingText}>4.8 (120 reviews)</Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.price}>$2.99</Text>
            <Text style={styles.unit}>/ per kg</Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>
            Fresh, organic, and naturally sweet bananas perfect for your healthy breakfast or a quick snack. Sourced directly from local organic farms ensuring the highest quality and freshness.
          </Text>

          <Text style={styles.sectionTitle}>Delivery Information</Text>
          <View style={styles.deliveryInfo}>
            <Ionicons name="time-outline" size={20} color="#10B981" />
            <Text style={styles.deliveryText}>Available for Morning & Evening slots</Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.quantitySelector}>
          <TouchableOpacity style={styles.qtyBtn}>
            <Ionicons name="remove" size={20} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.qtyText}>1</Text>
          <TouchableOpacity style={styles.qtyBtn}>
            <Ionicons name="add" size={20} color="#111827" />
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity style={styles.addToCartButton}>
          <Ionicons name="cart" size={20} color="#FFFFFF" style={{marginRight: 8}} />
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
  },
  videoContainer: {
    width: "100%",
    height: 300,
    position: "relative",
  },
  productImage: {
    width: "100%",
    height: "100%",
  },
  playButtonOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  videoText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    marginTop: 8,
  },
  detailsContainer: {
    padding: 20,
  },
  categoryBadge: {
    backgroundColor: "#ECFDF5",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginBottom: 12,
  },
  categoryText: {
    color: "#10B981",
    fontSize: 12,
    fontWeight: "bold",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  ratingText: {
    marginLeft: 8,
    color: "#6B7280",
    fontSize: 14,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 20,
  },
  price: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#10B981",
  },
  unit: {
    fontSize: 16,
    color: "#6B7280",
    marginBottom: 4,
    marginLeft: 4,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: "#4B5563",
    lineHeight: 24,
    marginBottom: 24,
  },
  deliveryInfo: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    padding: 12,
    borderRadius: 8,
  },
  deliveryText: {
    marginLeft: 8,
    color: "#4B5563",
    fontSize: 14,
  },
  footer: {
    flexDirection: "row",
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    alignItems: "center",
  },
  quantitySelector: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    marginRight: 16,
  },
  qtyBtn: {
    padding: 12,
  },
  qtyText: {
    fontSize: 16,
    fontWeight: "bold",
    marginHorizontal: 8,
  },
  addToCartButton: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#10B981",
    paddingVertical: 16,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  addToCartText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
