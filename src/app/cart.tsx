import { ScrollView, Text, View, Pressable, TextInput, Alert } from 'react-native';
import { useState } from 'react';
import { useCart } from '@/context/cart-context';
import { CartItem } from '@/types/sushi';
import * as AC from '@bacons/apple-colors';

export default function CartScreen() {
  const { items, total, itemCount, updateQuantity, removeItem, clearCart, addNote } = useCart();

  const handleCheckout = () => {
    if (items.length === 0) {
      Alert.alert('Empty Cart', 'Please add items to your cart before checking out.');
      return;
    }

    Alert.alert(
      'Order Placed!',
      `Thank you for your order! Total: $${total.toFixed(2)}\n\nEstimated time: 15-20 minutes`,
      [
        {
          text: 'OK',
          onPress: () => clearCart(),
        },
      ]
    );
  };

  if (items.length === 0) {
    return (
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: AC.systemBackground,
        gap: 16,
      }}>
        <Text style={{ fontSize: 64 }}>🛒</Text>
        <Text style={{
          fontSize: 24,
          fontWeight: '600',
          color: AC.label,
          textAlign: 'center',
        }}>
          Your Cart is Empty
        </Text>
        <Text style={{
          fontSize: 16,
          color: AC.secondaryLabel,
          textAlign: 'center',
          paddingHorizontal: 40,
        }}>
          Add some delicious sushi from our menu to get started!
        </Text>
      </View>
    );
  }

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
          🛒 Your Cart
        </Text>
        <Text style={{
          fontSize: 16,
          color: 'white',
          textAlign: 'center',
          marginTop: 4,
          opacity: 0.9,
        }}>
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </Text>
      </View>

      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ padding: 16, gap: 12 }}
      >
        {items.map((item) => (
          <CartItemCard
            key={item.id}
            item={item}
            onUpdateQuantity={(quantity) => updateQuantity(item.id, quantity)}
            onRemove={() => removeItem(item.id)}
            onAddNote={(notes) => addNote(item.id, notes)}
          />
        ))}
      </ScrollView>

      {/* Footer with Total and Checkout */}
      <View style={{
        padding: 20,
        backgroundColor: AC.secondarySystemBackground,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        gap: 16,
      }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ fontSize: 20, fontWeight: '600', color: AC.label }}>
            Total:
          </Text>
          <Text style={{
            fontSize: 24,
            fontWeight: '700',
            color: AC.systemRed,
            fontVariant: ['tabular-nums'],
          }}>
            ${total.toFixed(2)}
          </Text>
        </View>

        <Pressable
          onPress={handleCheckout}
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
            Place Order
          </Text>
        </Pressable>

        <Pressable
          onPress={() => {
            Alert.alert(
              'Clear Cart',
              'Are you sure you want to remove all items from your cart?',
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Clear', style: 'destructive', onPress: clearCart },
              ]
            );
          }}
          style={{
            paddingVertical: 12,
          }}
        >
          <Text style={{
            color: AC.systemRed,
            fontWeight: '600',
            fontSize: 16,
            textAlign: 'center',
          }}>
            Clear Cart
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

function CartItemCard({
  item,
  onUpdateQuantity,
  onRemove,
  onAddNote
}: {
  item: CartItem;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
  onAddNote: (notes: string) => void;
}) {
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState(item.notes || '');

  const handleNotesSubmit = () => {
    onAddNote(notes);
    setShowNotes(false);
  };

  return (
    <View style={{
      backgroundColor: AC.secondarySystemBackground,
      borderRadius: 16,
      padding: 16,
      borderCurve: 'continuous',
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
            <Pressable onPress={onRemove}>
              <Text style={{ fontSize: 20, color: AC.systemRed }}>×</Text>
            </Pressable>
          </View>

          <Text style={{
            fontSize: 14,
            color: AC.secondaryLabel,
          }} selectable>
            ${item.price.toFixed(2)} each
          </Text>

          {/* Quantity Controls */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Pressable
                onPress={() => onUpdateQuantity(item.quantity - 1)}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: AC.systemRed,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ color: 'white', fontSize: 18, fontWeight: '600' }}>−</Text>
              </Pressable>

              <Text style={{
                fontSize: 18,
                fontWeight: '600',
                color: AC.label,
                minWidth: 30,
                textAlign: 'center',
                fontVariant: ['tabular-nums'],
              }}>
                {item.quantity}
              </Text>

              <Pressable
                onPress={() => onUpdateQuantity(item.quantity + 1)}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: AC.systemRed,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ color: 'white', fontSize: 18, fontWeight: '600' }}>+</Text>
              </Pressable>
            </View>

            <Text style={{
              fontSize: 18,
              fontWeight: '700',
              color: AC.systemRed,
              fontVariant: ['tabular-nums'],
            }} selectable>
              ${(item.price * item.quantity).toFixed(2)}
            </Text>
          </View>

          {/* Notes Section */}
          <View style={{ marginTop: 8 }}>
            {!showNotes ? (
              <Pressable onPress={() => setShowNotes(true)}>
                <Text style={{
                  color: AC.systemBlue,
                  fontSize: 14,
                  fontWeight: '500',
                }}>
                  {item.notes ? `Note: ${item.notes}` : 'Add special instructions...'}
                </Text>
              </Pressable>
            ) : (
              <View style={{ gap: 8 }}>
                <TextInput
                  value={notes}
                  onChangeText={setNotes}
                  placeholder="Add special instructions..."
                  placeholderTextColor={AC.placeholderText}
                  style={{
                    backgroundColor: AC.systemBackground,
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    borderRadius: 8,
                    borderCurve: 'continuous',
                    color: AC.label,
                    fontSize: 14,
                  }}
                  multiline
                  autoFocus
                />
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <Pressable
                    onPress={handleNotesSubmit}
                    style={{
                      backgroundColor: AC.systemBlue,
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                      borderRadius: 8,
                      borderCurve: 'continuous',
                    }}
                  >
                    <Text style={{ color: 'white', fontSize: 12, fontWeight: '600' }}>
                      Save
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => {
                      setNotes(item.notes || '');
                      setShowNotes(false);
                    }}
                    style={{
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                    }}
                  >
                    <Text style={{ color: AC.secondaryLabel, fontSize: 12, fontWeight: '600' }}>
                      Cancel
                    </Text>
                  </Pressable>
                </View>
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
}