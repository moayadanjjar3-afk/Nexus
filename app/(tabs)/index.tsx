import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import CustomText from "../../components/CustomText";

const { width } = Dimensions.get("window");
// Mock Data
const BANNERS = [
  { id: "1", title: "تخفيضات الشتاء", color: "#ffccbc" },
  { id: "2", title: "وصل حديثاً", color: "#d1c4e9" },
  { id: "3", title: "أفضل المنتجات", color: "#c8e6c9" },
];

const CATEGORIES = ["الكل", "أحذية", "ملابس", "ساعات", "حقائب"];

const PRODUCTS = [
  { id: "1", name: "ساعة ذكية", price: "299$", img: "⌚" },
  { id: "2", name: "حذاء رياضي", price: "120$", img: "👟" },
  { id: "3", name: "حقيبة يد", price: "450$", img: "👜" },
  { id: "4", name: "نظارة شمسية", price: "85$", img: "🕶️" },
];

const HomeScreen = () => {
  const router = useRouter();
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // --- Auto-Scroll Logic ---
  useEffect(() => {
    let timer = setInterval(() => {
      if (activeIndex === BANNERS.length - 1) {
        flatListRef.current?.scrollToIndex({ index: 0, animated: true });
      } else {
        flatListRef.current?.scrollToIndex({
          index: activeIndex + 1,
          animated: true,
        });
      }
    }, 3000); // 3 seconds interval

    return () => clearInterval(timer);
  }, [activeIndex]);

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 70 }}
    >
      {/* 1. AUTO-SCROLLING HORIZONTAL BANNER */}
      <View style={styles.bannerContainer}>
        <FlatList
          ref={flatListRef}
          data={BANNERS}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => {
            setActiveIndex(Math.round(e.nativeEvent.contentOffset.x / width));
          }}
          renderItem={({ item }) => (
            <View style={[styles.bannerCard, { backgroundColor: item.color }]}>
              <CustomText weight="900" style={styles.bannerTitle}>
                {item.title}
              </CustomText>
              <TouchableOpacity style={styles.bannerButton}>
                <CustomText weight="700" style={{ color: "#FFF" }}>
                  اكتشف الآن
                </CustomText>
              </TouchableOpacity>
            </View>
          )}
          keyExtractor={(item) => item.id}
        />
      </View>

      {/* 2. CATEGORY SELECTOR */}
      <View style={styles.sectionHeader}>
        <CustomText weight="800" style={styles.sectionTitle}>
          الأقسام
        </CustomText>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.catList}
      >
        {CATEGORIES.map((cat, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.catBadge, index === 0 && styles.activeCat]}
          >
            <CustomText
              weight="600"
              style={[styles.catText, index === 0 && { color: "#FFF" }]}
            >
              {cat}
            </CustomText>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* 3. PRODUCT GRID */}
      <View style={styles.sectionHeader}>
        <CustomText weight="800" style={styles.sectionTitle}>
          منتجاتنا
        </CustomText>
      </View>
      <View style={styles.productGrid}>
        {PRODUCTS.map((item) => (
          <View key={item.id} style={styles.productCard}>
            <View style={styles.imgPlaceholder}>
              <CustomText style={{ fontSize: 40 }}>{item.img}</CustomText>
            </View>
            <CustomText weight="700" style={styles.pName}>
              {item.name}
            </CustomText>
            <CustomText weight="400" style={styles.pPrice}>
              {item.price}
            </CustomText>
            <TouchableOpacity
              style={styles.addBtn}
              onPress={() =>
                router.push({
                  pathname: "/TABS/Regisger_User/Login", // Your target route
                  params: {
                    id: item.id,
                    name: item.name,
                    price: item.price,
                  },
                })
              }
            >
              <CustomText weight="900" style={{ color: "#FFF" }}>
                +
              </CustomText>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ffc281" },

  // Banner Styles
  bannerContainer: { marginTop: 20 },
  bannerCard: {
    width: width - 40,
    height: 180,
    marginHorizontal: 20,
    borderRadius: 25,
    padding: 25,
    justifyContent: "center",
  },
  bannerTitle: { fontSize: 28, color: "#333", marginBottom: 15 },
  bannerButton: {
    backgroundColor: "#333",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignSelf: "flex-end",
  },

  // Section Styles
  sectionHeader: {
    paddingHorizontal: 20,
    marginTop: 30,
    marginBottom: 15,
  },
  sectionTitle: { fontSize: 22, color: "#1A1A1A" },

  // Category Styles
  catList: { paddingLeft: 20, paddingBottom: 10 },
  catBadge: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: "#F2F2F7",
    marginRight: 10,
  },
  activeCat: { backgroundColor: "#333" },
  catText: { fontSize: 14, color: "#333" },

  // Product Grid Styles
  productGrid: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    paddingHorizontal: 15,
    justifyContent: "space-between",
  },
  productCard: {
    width: width / 2 - 25,
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#EEE",
    alignItems: "center",
  },
  imgPlaceholder: {
    width: "100%",
    height: 100,
    backgroundColor: "#F9F9F9",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  pName: { fontSize: 16, color: "#333" },
  pPrice: { fontSize: 14, color: "#888", marginTop: 4 },
  addBtn: {
    position: "absolute",
    bottom: 10,
    left: 10,
    backgroundColor: "#333",
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
});
