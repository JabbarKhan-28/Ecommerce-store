import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

const CART_ITEMS = [
  {
    id: "1",
    name: "Fresh Organic Bananas",
    price: 2.99,
    quantity: 2,
    image: "https://images.unsplash.com/photo-1571501478200-84b5fc2521ac?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "2",
    name: "Ceramic Table Lamp",
    price: 45.00,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=400&auto=format&fit=crop",
  },
];

export default function CartScreen() {
  const [deliverySlot, setDeliverySlot] = useState("Morning");

  const subtotal = CART_ITEMS.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = 5.00;
  const total = subtotal + deliveryFee;

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Cart</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Cart Items */}
        <View style={styles.cartList}>
          {CART_ITEMS.map((item) => (
            <View key={item.id} style={styles.cartItem}>
              <Image source={{ uri: item.image }} style={styles.itemImage} />
              <View style={styles.itemDetails}>
                <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
                <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
              </View>
              <View style={styles.quantityContainer}>
                <TouchableOpacity style={styles.qtyButton}>
                  <Ionicons name="remove" size={16} color="#4B5563" />
                </TouchableOpacity>
                <Text style={styles.qtyText}>{item.quantity}</Text>
                <TouchableOpacity style={styles.qtyButton}>
                  <Ionicons name="add" size={16} color="#4B5563" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Delivery Slot Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Delivery Slot</Text>
          <View style={styles.slotContainer}>
            <TouchableOpacity 
              style={[styles.slotButton, deliverySlot === "Morning" && styles.slotButtonActive]}
              onPress={() => setDeliverySlot("Morning")}
            >
              <Ionicons 
                name="sunny-outline" 
                size={24} 
                color={deliverySlot === "Morning" ? "#10B981" : "#6B7280"} 
              />
              <Text style={[styles.slotTitle, deliverySlot === "Morning" && styles.slotTextActive]}>
                Morning
              </Text>
              <Text style={styles.slotTime}>8 AM - 12 PM</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.slotButton, deliverySlot === "Evening" && styles.slotButtonActive]}
              onPress={() => setDeliverySlot("Evening")}
            >
              <Ionicons 
                name="moon-outline" 
                size={24} 
                color={deliverySlot === "Evening" ? "#10B981" : "#6B7280"} 
              />
              <Text style={[styles.slotTitle, deliverySlot === "Evening" && styles.slotTextActive]}>
                Evening
              </Text>
              <Text style={styles.slotTime}>4 PM - 8 PM</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Subtotal</Text>
            <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Delivery Fee</Text>
            <Text style={styles.summaryValue}>${deliveryFee.toFixed(2)}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalText}>Total</Text>
            <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Checkout Button */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.checkoutButton}
          onPress={() => {
            alert('Order Placed Successfully!');
            router.push('/(tabs)/orders');
          }}
        >
          <Text style={styles.checkoutText}>Place Order (${total.toFixed(2)})</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
  },
  scrollContent: {
    padding: 20,
  },
  cartList: {
    marginBottom: 24,
  },
  cartItem: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  itemImage: {
    width: 70,
    height: 70,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
  },
  itemDetails: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#10B981",
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: 20,
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  qtyButton: {
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
  },
  qtyText: {
    marginHorizontal: 12,
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  section: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 16,
  },
  slotContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  slotButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginHorizontal: 4,
  },
  slotButtonActive: {
    borderColor: "#10B981",
    backgroundColor: "#ECFDF5",
  },
  slotTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#4B5563",
    marginTop: 8,
    marginBottom: 4,
  },
  slotTextActive: {
    color: "#10B981",
  },
  slotTime: {
    fontSize: 12,
    color: "#6B7280",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  summaryText: {
    fontSize: 14,
    color: "#6B7280",
  },
  summaryValue: {
    fontSize: 14,
    color: "#111827",
    fontWeight: "500",
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 12,
  },
  totalText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111827",
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#10B981",
  },
  footer: {
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  checkoutButton: {
    backgroundColor: "#10B981",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  checkoutText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
