import { ScrollView, Text, View } from 'react-native';
import * as AC from '@bacons/apple-colors';

// Mock order data for demonstration
const mockOrders = [
  {
    id: '1',
    date: new Date(2026, 1, 11, 12, 30),
    items: [
      { name: 'Salmon Nigiri', quantity: 2, price: 6.50 },
      { name: 'Spicy Tuna Roll', quantity: 1, price: 9.50 },
    ],
    total: 22.50,
    status: 'completed' as const,
  },
  {
    id: '2',
    date: new Date(2026, 1, 8, 19, 15),
    items: [
      { name: 'Dragon Roll', quantity: 1, price: 14.50 },
      { name: 'Miso Soup', quantity: 2, price: 3.50 },
      { name: 'Edamame', quantity: 1, price: 4.50 },
    ],
    total: 26.00,
    status: 'completed' as const,
  },
  {
    id: '3',
    date: new Date(2026, 1, 5, 13, 45),
    items: [
      { name: 'California Roll', quantity: 2, price: 8.50 },
      { name: 'Tuna Sashimi', quantity: 1, price: 15.00 },
    ],
    total: 32.00,
    status: 'completed' as const,
  },
];

export default function OrdersScreen() {
  if (mockOrders.length === 0) {
    return (
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: AC.systemBackground,
        gap: 16,
      }}>
        <Text style={{ fontSize: 64 }}>📋</Text>
        <Text style={{
          fontSize: 24,
          fontWeight: '600',
          color: AC.label,
          textAlign: 'center',
        }}>
          No Orders Yet
        </Text>
        <Text style={{
          fontSize: 16,
          color: AC.secondaryLabel,
          textAlign: 'center',
          paddingHorizontal: 40,
        }}>
          Your order history will appear here after you place your first order.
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
          📋 Order History
        </Text>
        <Text style={{
          fontSize: 16,
          color: 'white',
          textAlign: 'center',
          marginTop: 4,
          opacity: 0.9,
        }}>
          {mockOrders.length} previous {mockOrders.length === 1 ? 'order' : 'orders'}
        </Text>
      </View>

      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ padding: 16, gap: 12 }}
      >
        {mockOrders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </ScrollView>
    </View>
  );
}

function OrderCard({ order }: { order: typeof mockOrders[0] }) {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = () => {
    switch (order.status) {
      case 'preparing':
        return AC.systemOrange;
      case 'ready':
        return AC.systemBlue;
      case 'completed':
        return AC.systemGreen;
      default:
        return AC.secondaryLabel;
    }
  };

  const getStatusText = () => {
    switch (order.status) {
      case 'preparing':
        return 'Preparing';
      case 'ready':
        return 'Ready for Pickup';
      case 'completed':
        return 'Completed';
      default:
        return 'Unknown';
    }
  };

  return (
    <View style={{
      backgroundColor: AC.secondarySystemBackground,
      borderRadius: 16,
      padding: 16,
      borderCurve: 'continuous',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    }}>
      {/* Order Header */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <View>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: AC.label,
          }} selectable>
            Order #{order.id}
          </Text>
          <Text style={{
            fontSize: 14,
            color: AC.secondaryLabel,
            marginTop: 2,
          }} selectable>
            {formatDate(order.date)}
          </Text>
        </View>

        <View style={{
          backgroundColor: getStatusColor(),
          paddingHorizontal: 8,
          paddingVertical: 4,
          borderRadius: 8,
          borderCurve: 'continuous',
        }}>
          <Text style={{
            fontSize: 12,
            color: 'white',
            fontWeight: '600',
          }}>
            {getStatusText()}
          </Text>
        </View>
      </View>

      {/* Order Items */}
      <View style={{ gap: 6, marginBottom: 12 }}>
        {order.items.map((item, index) => (
          <View key={index} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{
              fontSize: 14,
              color: AC.label,
              flex: 1,
            }} selectable>
              {item.quantity}× {item.name}
            </Text>
            <Text style={{
              fontSize: 14,
              color: AC.secondaryLabel,
              fontVariant: ['tabular-nums'],
            }} selectable>
              ${(item.price * item.quantity).toFixed(2)}
            </Text>
          </View>
        ))}
      </View>

      {/* Order Total */}
      <View style={{
        borderTopWidth: 1,
        borderTopColor: AC.separator,
        paddingTop: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: AC.label,
        }}>
          Total:
        </Text>
        <Text style={{
          fontSize: 18,
          fontWeight: '700',
          color: AC.systemRed,
          fontVariant: ['tabular-nums'],
        }} selectable>
          ${order.total.toFixed(2)}
        </Text>
      </View>
    </View>
  );
}