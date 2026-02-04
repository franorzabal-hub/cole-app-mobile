import React, { useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { Trash2, CalendarCheck, RefreshCw } from 'lucide-react-native';

const Stack = createNativeStackNavigator();

function EmptyState({ onRefresh, refreshing }: { onRefresh: () => void; refreshing: boolean }) {
  return (
    <View
      style={styles.emptyStateContainer}
      accessibilityLiveRegion="polite"
    >
      <CalendarCheck size={64} color="#C7C7CC" />
      <Text style={styles.emptyStateTitle}>Todo al día</Text>
      <Text style={styles.emptyStateText}>No hay eventos pendientes en este momento.</Text>

      <TouchableOpacity
        style={styles.refreshButton}
        onPress={onRefresh}
        disabled={refreshing}
        accessibilityRole="button"
        accessibilityLabel="Actualizar lista de eventos"
        accessibilityState={{ busy: refreshing, disabled: refreshing }}
      >
        {refreshing ? (
          <ActivityIndicator size="small" color="#007AFF" />
        ) : (
          <View style={styles.refreshContent}>
            <RefreshCw size={20} color="#007AFF" />
            <Text style={styles.refreshButtonText}>Actualizar</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

type Item = {
  id: string;
  title: string;
};

const INITIAL_ITEMS: Item[] = [
  { id: '1', title: 'Reunión de Padres' },
  { id: '2', title: 'Entrega de Boletines' },
  { id: '3', title: 'Excursión al Museo' },
];

function ListItem({ item, onDelete }: { item: Item; onDelete: (id: string) => void }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = () => {
    Alert.alert(
      "Eliminar elemento",
      "¿Estás seguro de que deseas eliminar este elemento?",
      [
        {
          text: "Cancelar",
          style: "cancel"
        },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            setIsDeleting(true);
            // Simulate API call
            setTimeout(() => {
              onDelete(item.id);
              // No need to set isDeleting(false) as the component will be unmounted
            }, 1000);
          }
        }
      ]
    );
  };

  return (
    <View style={styles.itemContainer}>
      <Text style={styles.itemTitle}>{item.title}</Text>
      <TouchableOpacity
        onPress={handleDelete}
        disabled={isDeleting}
        style={styles.deleteButton}
        accessibilityRole="button"
        accessibilityLabel={`Eliminar ${item.title}`}
        accessibilityHint="Elimina este elemento de la lista permanentemente"
        accessibilityState={{ disabled: isDeleting, busy: isDeleting }}
      >
        {isDeleting ? (
          <ActivityIndicator size="small" color="#FF3B30" />
        ) : (
          <Trash2 size={24} color="#FF3B30" />
        )}
      </TouchableOpacity>
    </View>
  );
}

function HomeScreen() {
  const [items, setItems] = useState<Item[]>(INITIAL_ITEMS);
  const [refreshing, setRefreshing] = useState(false);

  const handleDeleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // Simulate network request to reset data
    setTimeout(() => {
      setItems(INITIAL_ITEMS);
      setRefreshing(false);
    }, 2000);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header} accessibilityRole="header">Eventos Próximos</Text>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ListItem item={item} onDelete={handleDeleteItem} />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<EmptyState onRefresh={onRefresh} refreshing={refreshing} />}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#007AFF"
            title="Actualizando..."
            titleColor="#007AFF"
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    margin: 20,
    color: '#000',
  },
  listContent: {
    paddingHorizontal: 20,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  itemTitle: {
    fontSize: 17,
    fontWeight: '500',
    color: '#000',
  },
  deleteButton: {
    padding: 8,
    marginLeft: 8,
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyStateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#8E8E93',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
  },
  refreshButton: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: '#E5F1FF',
    borderRadius: 8,
    minWidth: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },
  refreshContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  refreshButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Inicio',
          headerLargeTitle: true,
          headerStyle: { backgroundColor: '#fff' },
        }}
      />
    </Stack.Navigator>
  );
}
