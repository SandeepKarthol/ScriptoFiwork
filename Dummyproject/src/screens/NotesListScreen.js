import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  Button,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logout as logoutAction } from '../slices/authSlice';
import { clearTodos, fetchTodos } from '../slices/todosSlice';

/**
 * Each todo item display
 */
function TodoItem({item}) {
  return (
    <View style={styles.item}>
      <Text style={{fontWeight: '600'}}>{item.todo}</Text>
      <Text>Completed: {item.completed ? 'Yes' : 'No'}</Text>
      <Text>User ID: {item.userId}</Text>
    </View>
  );
}

export default function NotesListScreen({navigation}) {
  const dispatch = useDispatch();
  const {items, loading, error} = useSelector(s => s.todos);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const onRefresh = () => {
    dispatch(fetchTodos());
  };

  const onRetry = () => {
    dispatch(fetchTodos());
  };

  const onLogout = async () => {
    try {
      await AsyncStorage.removeItem('user');
    } catch (e) {
      console.warn('Failed to remove user from AsyncStorage', e);
    }
    dispatch(clearTodos());
    dispatch(logoutAction());
    navigation.replace('Login');
  };

  return (
    <View style={{flex: 1}}>
      <View style={styles.headerButtons}>
        <Button title="Logout" onPress={onLogout} />
      </View>

      {loading && items.length === 0 ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text>Loading todos...</Text>
        </View>
      ) : error && items.length === 0 ? (
        <View style={styles.center}>
          <Text style={{color: 'red', marginBottom: 12}}>
            Error: {String(error)}
          </Text>
          <Button title="Retry" onPress={onRetry} />
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={it => String(it.id)}
          renderItem={({item}) => <TodoItem item={item} />}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={onRefresh} />
          }
          contentContainerStyle={items.length === 0 ? {flex: 1} : {padding: 12}}
          ListEmptyComponent={
            <View style={styles.center}>
              <Text>No todos found.</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  headerButtons: {padding: 10, alignItems: 'flex-end'},
  center: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  item: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: 'white',
  },
});
