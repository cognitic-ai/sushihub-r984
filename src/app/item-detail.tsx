import { useState } from 'react';
import { ScrollView, Text, View, Pressable, TextInput, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { sushiMenu } from '@/data/sushi-menu';
import { useCart } from '@/context/cart-context';
import * as AC from '@bacons/apple-colors';

export default function ItemDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  const item = sushiMenu.find(item => item.id === id);

  if (!item) {
    return (
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: AC.systemBackground,
        gap: 16,
      }}>
        <Text style={{ fontSize: 64 }}>❓</Text>
        <Text style={{
          fontSize: 24,
          fontWeight: '600',
          color: AC.label,
          textAlign: 'center',
        }}>
          Item Not Found
        </Text>
        <Pressable
          onPress={() => router.back()}
          style={{
            backgroundColor: AC.systemRed,
            paddingHorizontal: 20,
            paddingVertical: 12,
            borderRadius: 12,
            borderCurve: 'continuous',
          }}
        >
          <Text style={{
            color: 'white',
            fontWeight: '600',
            fontSize: 16,
          }}>
            Go Back
          </Text>
        </Pressable>
      </View>
    );
  }

  const handleAddToCart = () => {
    // Add the specified quantity to cart
    for (let i = 0; i < quantity; i++) {
      addItem(item);
    }

    // Add notes if provided
    if (notes.trim()) {
      // This is a simplified implementation - in a real app you'd want to handle notes per cart item
      Alert.alert(
        'Added to Cart!',
        `${quantity} × ${item.name} added to cart${notes ? ` with note: "${notes}"` : ''}`,
        [
          {
            text: 'Continue Shopping',
            onPress: () => router.back(),
          },
          {
            text: 'View Cart',
            onPress: () => router.push('/cart'),
          },
        ]
      );
    } else {
      Alert.alert(
        'Added to Cart!',
        `${quantity} × ${item.name} added to cart`,
        [
          {
            text: 'Continue Shopping',
            onPress: () => router.back(),
          },
          {
            text: 'View Cart',
            onPress: () => router.push('/cart'),
          },
        ]
      );
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: AC.systemBackground }}>
      {/* Header */}
      <View style={{
        padding: 20,
        paddingTop: 60,
        backgroundColor: AC.systemRed,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        alignItems: 'center',
        gap: 8,
      }}>
        <View style={{
          width: 80,
          height: 80,
          borderRadius: 20,
          backgroundColor: AC.systemBackground,
          alignItems: 'center',
          justifyContent: 'center',
          borderCurve: 'continuous',
        }}>
          <Text style={{ fontSize: 48 }}>{item.image}</Text>
        </View>

        <Text style={{
          fontSize: 24,
          fontWeight: 'bold',
          color: 'white',
          textAlign: 'center',
        }}>
          {item.name}
        </Text>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Text style={{
            fontSize: 20,
            fontWeight: '700',
            color: 'white',
            fontVariant: ['tabular-nums'],
          }}>
            ${item.price.toFixed(2)}
          </Text>

          {item.popular && (
            <View style={{
              backgroundColor: AC.systemOrange,
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 8,
              borderCurve: 'continuous',
            }}>
              <Text style={{ fontSize: 12, color: 'white', fontWeight: '600' }}>POPULAR</Text>
            </View>
          )}

          {item.spicy && (
            <Text style={{ fontSize: 18 }}>🌶️</Text>
          )}

          {item.vegetarian && (
            <Text style={{ fontSize: 18 }}>🌱</Text>
          )}
        </View>

        <Pressable
          onPress={() => router.back()}
          style={{
            position: 'absolute',
            top: 60,
            left: 20,
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ fontSize: 18, color: 'white' }}>×</Text>
        </Pressable>
      </View>

      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ padding: 20, gap: 20 }}
      >
        {/* Description */}
        <View>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: AC.label,
            marginBottom: 8,
          }}>
            Description
          </Text>
          <Text style={{
            fontSize: 16,
            color: AC.secondaryLabel,
            lineHeight: 22,
          }} selectable>
            {item.description}
          </Text>
        </View>

        {/* Ingredients */}
        <View>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: AC.label,
            marginBottom: 8,
          }}>
            Ingredients
          </Text>
          <View style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 8,
          }}>
            {item.ingredients.map((ingredient, index) => (
              <View
                key={index}
                style={{
                  backgroundColor: AC.secondarySystemBackground,
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 12,
                  borderCurve: 'continuous',
                }}
              >
                <Text style={{
                  fontSize: 14,
                  color: AC.label,
                  fontWeight: '500',
                }}>
                  {ingredient}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Category */}
        <View>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: AC.label,
            marginBottom: 8,
          }}>
            Category
          </Text>
          <Text style={{
            fontSize: 16,
            color: AC.secondaryLabel,
            textTransform: 'capitalize',
          }} selectable>
            {item.category}
          </Text>
        </View>

        {/* Quantity Selector */}
        <View>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: AC.label,
            marginBottom: 12,
          }}>
            Quantity
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <Pressable
              onPress={() => setQuantity(Math.max(1, quantity - 1))}
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: AC.secondarySystemBackground,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 20, color: AC.label, fontWeight: '600' }}>−</Text>
            </Pressable>

            <Text style={{
              fontSize: 20,
              fontWeight: '600',
              color: AC.label,
              minWidth: 40,
              textAlign: 'center',
              fontVariant: ['tabular-nums'],
            }}>
              {quantity}
            </Text>

            <Pressable
              onPress={() => setQuantity(quantity + 1)}
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: AC.secondarySystemBackground,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 20, color: AC.label, fontWeight: '600' }}>+</Text>
            </Pressable>
          </View>
        </View>

        {/* Special Instructions */}
        <View>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: AC.label,
            marginBottom: 12,
          }}>
            Special Instructions
          </Text>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Any special requests or modifications..."
            placeholderTextColor={AC.placeholderText}
            style={{
              backgroundColor: AC.secondarySystemBackground,
              paddingHorizontal: 16,
              paddingVertical: 12,
              borderRadius: 12,
              borderCurve: 'continuous',
              color: AC.label,
              fontSize: 16,
              minHeight: 80,
            }}
            multiline
            textAlignVertical="top"
          />
        </View>
      </ScrollView>

      {/* Add to Cart Button */}
      <View style={{
        padding: 20,
        backgroundColor: AC.secondarySystemBackground,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
      }}>
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: AC.label,
          }}>
            Total:
          </Text>
          <Text style={{
            fontSize: 22,
            fontWeight: '700',
            color: AC.systemRed,
            fontVariant: ['tabular-nums'],
          }}>
            ${(item.price * quantity).toFixed(2)}
          </Text>
        </View>

        <Pressable
          onPress={handleAddToCart}
          style={{
            backgroundColor: AC.systemRed,
            paddingVertical: 16,
            borderRadius: 16,
            borderCurve: 'continuous',
          }}
        >
          <Text style={{
            color: 'white',
            fontWeight: '600',
            fontSize: 18,
            textAlign: 'center',
          }}>
            Add {quantity} to Cart
          </Text>
        </Pressable>
      </View>
    </View>
  );
}