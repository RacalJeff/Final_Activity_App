import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

const products = [
  {
    id: 1,
    name: 'Classic Pie',
    price: 120,
    image: require('./photos/Pie1.jpg'),
  },
  {
    id: 2,
    name: 'Chocolate Pie',
    price: 150,
    image: require('./photos/Pie2.jpg'),
  },
  {
    id: 3,
    name: 'Strawberry Pie',
    price: 180,
    image: require('./photos/Pie3.jpg'),
  },
  {
    id: 4,
    name: 'Blueberry Pie',
    price: 200,
    image: require('./photos/Pie4.jpg'),
  },
];

const Index = () => {
  const router = useRouter();

  const [cart, setCart] = useState<any[]>([]);

  // LOAD CART FROM STORAGE
  useEffect(() => {
    loadCart();
  }, []);

  // SAVE CART EVERY TIME IT CHANGES
  useEffect(() => {
    saveCart();
  }, [cart]);

  const loadCart = async () => {
    try {
      const savedCart = await AsyncStorage.getItem('cart');

      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const saveCart = async () => {
    try {
      await AsyncStorage.setItem('cart', JSON.stringify(cart));
    } catch (error) {
      console.log(error);
    }
  };

  const addToCart = (product: any) => {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

      setCart(updatedCart);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeItem = (id: number) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
  };

  const decreaseQuantity = (id: number) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
  };

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const grandTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <ScrollView className="flex-1 bg-white pt-10 px-4">

      <View className="items-center mb-8">
        <Text className="text-black text-[32px] font-bold">
          Shopie Pie
        </Text>

        <Text className="text-gray-600 text-[18px]">
          Greatest pie in the world
        </Text>
      </View>

      <View className="gap-6">

        {products.map((product) => (
          <View
            key={product.id}
            className="bg-white rounded-3xl p-4 shadow border border-gray-200"
          >

            <Image
              source={product.image}
              style={{
                width: '100%',
                height: 250,
                borderRadius: 20,
              }}
              resizeMode="cover"
            />

            <View className="mt-4">
              <Text className="text-2xl font-bold">
                {product.name}
              </Text>

              <Text className="text-lg text-gray-600 mt-1">
                ₱{product.price}
              </Text>

              <Pressable
                onPress={() => addToCart(product)}
                className="bg-black py-3 rounded-full mt-4 items-center"
              >
                <Text className="text-white font-bold">
                  Add to Cart
                </Text>
              </Pressable>
            </View>
          </View>
        ))}

      </View>

      <View className="mt-10 mb-10">

        <Text className="text-3xl font-bold mb-5">
          Cart
        </Text>

        {cart.length === 0 ? (
          <Text className="text-gray-500">
            Your cart is empty
          </Text>
        ) : (
          <>
            {cart.map((item) => (
              <View
                key={item.id}
                className="bg-gray-100 p-4 rounded-2xl mb-4"
              >

                <Text className="text-xl font-bold">
                  {item.name}
                </Text>

                <Text className="mt-1">
                  Quantity: {item.quantity}
                </Text>

                <Text className="mt-1">
                  Subtotal: ₱{item.price * item.quantity}
                </Text>

                <View className="flex-row gap-3 mt-4">

                  <Pressable
                    onPress={() => decreaseQuantity(item.id)}
                    className="bg-orange-500 px-4 py-2 rounded-full"
                  >
                    <Text className="text-white font-bold">
                      Remove 1
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={() => removeItem(item.id)}
                    className="bg-red-500 px-4 py-2 rounded-full"
                  >
                    <Text className="text-white font-bold">
                      Remove All
                    </Text>
                  </Pressable>

                </View>
              </View>
            ))}


            <View className="bg-black rounded-3xl p-5 mt-5">

              <Text className="text-white text-xl font-bold">
                Total Items: {totalItems}
              </Text>

              <Text className="text-white text-2xl font-bold mt-2">
               Total: ₱{grandTotal}
              </Text>

            </View>
          </>
        )}
      </View>
    </ScrollView>
  );
};

export default Index;