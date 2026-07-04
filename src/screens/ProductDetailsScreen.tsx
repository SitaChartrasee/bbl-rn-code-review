import React from 'react'
import { View, Text, Image, Button } from 'react-native'
import { useAppDispatch, useAppSelector } from '../store'
import { productActions } from '../store/productReducer';

const ProductDetailsScreen = () => {
  const product = useAppSelector(state => state.product);
  const dispatch = useAppDispatch();
  const { productsSelected, productFavorites } = product;

  const onSetFavorite = () => {
    const isAlreadyExist = productFavorites.includes(productsSelected!.id);
    if (isAlreadyExist) {
      dispatch(productActions.setProductFavorites(productFavorites.filter(id => id !== productsSelected!.id)));
      return;
    }
    dispatch(productActions.setProductFavorites([...productFavorites, productsSelected!.id]));
  }

  return (
    <View>
      <Image source={{ uri: productsSelected?.image }} style={{ aspectRatio: 1 }} />
      <Button testID="add-to-favorites" title={productFavorites.includes(productsSelected!.id) ? 'Remove from favorites' : 'Add to favorites'} onPress={onSetFavorite} />
      <Text>{productsSelected?.title}</Text>
    </View>
  )
}

export default ProductDetailsScreen;