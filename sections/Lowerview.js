import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, FlatList, Image, ActivityIndicator, Alert } from 'react-native';
import CustomButton from '../Button/Custombutton';
import { fetchUsers } from '../services/apiservices';

const LowerView = () => {
  const [users, setUsers] = useState([]);
  const [showList, setShowList] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (showList) {
      loadUsers();
    }
  }, [showList]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const apiUsers = await fetchUsers();
      setUsers(apiUsers);
    } catch (error) {
      console.error('Failed to load users:', error);
      Alert.alert('Error', 'Failed to load users from server');
    } finally {
      setLoading(false);
    }
  };

  const toggleUserList = () => {
    setShowList(prev => !prev);
  };

  const renderUserItem = ({ item }) => (
    <View style={styles.listItem}>
      <Text style={styles.listText}>Name: {item.name}</Text>
      <Text style={styles.listText}>Email: {item.email}</Text>
      <Text style={styles.listText}>Password: {item.password}</Text>
      {item.company && <Text style={styles.listText}>Company: {item.company}</Text>}
      {item.phone && <Text style={styles.listText}>Phone: {item.phone}</Text>}
    </View>
  );

  return (
    <View style={styles.lowerView}>
      <View style={styles.imageWrapper}>
        <Image
          source={{
            uri: 'https://media.istockphoto.com/id/907604158/photo/asian-water-lily-lotus-in-kerala.jpg?s=1024x1024&w=is&k=20&c=ZOyen8B3x8ePzoV5I6OzNHXxhBs_rUEG12qvUO77PgM=',
          }}
          style={styles.circleImage}
        />
      </View>

      <CustomButton
        title={showList ? 'Hide Users' : 'Show Users'}
        onPress={toggleUserList}
      />

      {loading && showList && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="white" />
          <Text style={styles.loadingText}>Loading users...</Text>
        </View>
      )}

      {showList && !loading ? (
        users.length > 0 ? (
          <FlatList
            data={users}
            keyExtractor={item => item.id}
            renderItem={renderUserItem}
            contentContainerStyle={styles.flatListContent}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <Text style={styles.emptyText}>No users available</Text>
        )
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  lowerView: {
    flex: 0.5,
    backgroundColor: 'skyblue',
    padding: 10,
  },
  imageWrapper: {
    alignItems: 'center',
    marginBottom: 15,
  },
  circleImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: 'white',
  },
  flatListContent: {
    paddingTop: 10,
  },
  listItem: {
    backgroundColor: 'white',
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
    width: '100%',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  listText: {
    fontSize: 14,
    marginBottom: 4,
    color: '#333',
  },
  emptyText: {
    color: 'white',
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16,
  },
  loadingContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  loadingText: {
    color: 'white',
    marginTop: 10,
    fontSize: 16,
  },
});

export default LowerView;
