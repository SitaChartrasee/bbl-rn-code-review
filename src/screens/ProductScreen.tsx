import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useState } from 'react'
import { View, Text, Button, Image, TouchableOpacity, RefreshControl } from 'react-native'
import { FlatList } from 'react-native-gesture-handler';
import { fetchStore, productActions } from '../store/productReducer';
import { useAppDispatch, useAppSelector } from '../store';

const ProductScreen = () => {
  const navigator = useNavigation();
  const [refreshing, setRefreshing] = useState(false);
  const dispatch = useAppDispatch();
  const products = useAppSelector(state => state.product.products);

  React.useEffect(() => {
    dispatch(fetchStore())
  }, []);

  const onDetails = useCallback((id: number) => {
    navigator.navigate('ProductDetailsScreen');
    const product = products.find(product => product.id === id);
    dispatch(productActions.setProductsSelected(product));
  }, [products]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  return (
    <View>
      <FlatList 
        data={products}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ padding: 16 }}
        refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        renderItem={({ item }) => {
          return (
            <TouchableOpacity testID="produc-details-screen" onPress={() => onDetails(item.id)}>
              <View>
                <Image source={{ uri: item.image }} style={{ height: 200, aspectRatio: 2/1 }} />
                <Text>{item.title}</Text>
                <Text>{item.price}</Text>
              </View>
            </TouchableOpacity>
          )
        }}
      />
    </View>
  )
}

export default ProductScreen;