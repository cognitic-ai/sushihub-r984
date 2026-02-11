import { useState } from 'react';
import { ScrollView, Text, View, Pressable, FlatList } from 'react-native';
import { Link } from 'expo-router';
import { sushiMenu, categories } from '@/data/sushi-menu';
import { SushiCategory, SushiItem } from '@/types/sushi';
import { useCart } from '@/context/cart-context';
import * as AC from '@bacons/apple-colors';

export default function MenuScreen() {
  const [selectedCategory, setSelectedCategory] = useState<SushiCategory>('nigiri');

  const filteredItems = sushiMenu.filter(item => item.category === selectedCategory);

  return (
    <View style={{ flex: 1, backgroundColor: AC.systemBackground }}>
      {/* Header */}
      <View style={{
        padding: 20,
        paddingTop: 60,
        backgroundColor: AC.systemRed,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
      }}>
        <Text style={{
          fontSize: 28,
          fontWeight: 'bold',
          color: 'white',
          textAlign: 'center',
        }}>
          🍣 Sakura Sushi
        </Text>
        <Text style={{
          fontSize: 16,
          color: 'white',
          textAlign: 'center',
          marginTop: 4,
          opacity: 0.9,
        }}>
          Fresh. Authentic. Delicious.
        </Text>
      </View>

      {/* Category Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingVertical: 12,
          gap: 8,
        }}
      >
        {categories.map((category) => (
          <Pressable
            key={category.id}
            onPress={() => setSelectedCategory(category.id as SushiCategory)}
            style={{
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 20,
              backgroundColor: selectedCategory === category.id ? AC.systemRed : AC.secondarySystemBackground,
              borderCurve: 'continuous',
            }}
          >
            <Text style={{
              color: selectedCategory === category.id ? 'white' : AC.label,
              fontWeight: selectedCategory === category.id ? '600' : '500',
            }}>
              {category.icon} {category.name}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Menu Items */}
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        renderItem={({ item }) => <SushiItemCard item={item} />}
      />
    </View>
  );
}

function SushiItemCard({ item }: { item: SushiItem }) {
  const { addItem } = useCart();

  return (
    <Link href={`/item-detail?id=${item.id}`} asChild>
      <Pressable style={{
        backgroundColor: AC.secondarySystemBackground,
        borderRadius: 16,
        padding: 16,
        borderCurve: 'continuous',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      }}>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        {/* Item Image/Emoji */}
        <View style={{
          width: 60,
          height: 60,
          borderRadius: 12,
          backgroundColor: AC.systemBackground,
          alignItems: 'center',
          justifyContent: 'center',
          borderCurve: 'continuous',
        }}>
          <Text style={{ fontSize: 28 }}>{item.image}</Text>
        </View>

        {/* Item Details */}
        <View style={{ flex: 1, gap: 4 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Text style={{
              fontSize: 18,
              fontWeight: '600',
              color: AC.label,
              flex: 1,
            }} selectable>
              {item.name}
            </Text>
            {item.popular && (
              <View style={{
                backgroundColor: AC.systemOrange,
                paddingHorizontal: 6,
                paddingVertical: 2,
                borderRadius: 8,
                borderCurve: 'continuous',
              }}>
                <Text style={{ fontSize: 10, color: 'white', fontWeight: '600' }}>POPULAR</Text>
              </View>
            )}
            {item.spicy && (
              <Text style={{ fontSize: 14 }}>🌶️</Text>
            )}
            {item.vegetarian && (
              <Text style={{ fontSize: 14 }}>🌱</Text>
            )}
          </View>

          <Text style={{
            fontSize: 14,
            color: AC.secondaryLabel,
            lineHeight: 18,
          }} selectable>
            {item.description}
          </Text>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
            <Text style={{
              fontSize: 18,
              fontWeight: '700',
              color: AC.systemRed,
              fontVariant: ['tabular-nums'],
            }} selectable>
              ${item.price.toFixed(2)}
            </Text>

            <Pressable
              onPress={(e) => {
                e.stopPropagation();
                addItem(item);
              }}
              style={{
                backgroundColor: AC.systemRed,
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 12,
                borderCurve: 'continuous',
              }}
            >
              <Text style={{
                color: 'white',
                fontWeight: '600',
                fontSize: 14,
              }}>
                Add to Cart
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Pressable>
    </Link>
  );
}
