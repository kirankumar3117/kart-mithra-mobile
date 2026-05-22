import { useRouter } from 'expo-router';
import { ArrowLeft, Camera, Check, CheckCircle2, FileText, MapPin, Star, Store } from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert, Image, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SHOPS = [
  { 
    id: '1', 
    name: 'Kiggidi Supermarket', 
    address: 'Main Road, Kanchikacherla', 
    rating: '4.8', 
    distance: '1.2 km', 
    image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&q=80&w=200',
    tags: ['Fast Delivery', 'Top Rated']
  },
  { 
    id: '2', 
    name: 'Sri Lakshmi Provisions', 
    address: 'Market Street, Near Temple', 
    rating: '4.5', 
    distance: '2.5 km', 
    image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=200',
    tags: ['Wholesale']
  },
  { 
    id: '3', 
    name: 'FreshMart Groceries', 
    address: 'Bypass Road', 
    rating: '4.9', 
    distance: '3.1 km', 
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=200',
    tags: ['Organic', 'Premium']
  },
];

export default function GroceryShopSelectionScreen() {
  const router = useRouter();
  const [selectedShopId, setSelectedShopId] = useState<string>(SHOPS[0].id);
  const [isDefault, setIsDefault] = useState(false);

  const handleUploadList = () => {
    router.push({
      pathname: '/cart',
      params: { mode: 'paper_list', storeId: selectedShopId }
    });
  };

  const handleAddItems = () => {
    router.push({
      pathname: '/create-list',
      params: { category: 'Staples' }
    });
  };

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <SafeAreaView className="flex-1" edges={['top', 'bottom']}>
        
        {/* HEADER */}
        <View className="bg-white px-4 py-3 border-b border-gray-100 flex-row items-center">
          <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2 mr-2">
            <ArrowLeft size={24} color="#374151" />
          </TouchableOpacity>
          <View>
            <Text className="text-lg font-bold text-gray-900">Select Grocery Shop</Text>
            <Text className="text-xs text-gray-500 font-medium">Choose a shop to continue</Text>
          </View>
        </View>

        {/* SHOP LIST */}
        <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
          <Text className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Available Shops</Text>
          
          <View className="gap-y-3 pb-6">
            {SHOPS.map((shop) => {
              const isSelected = selectedShopId === shop.id;
              
              return (
                <TouchableOpacity
                  key={shop.id}
                  activeOpacity={0.8}
                  onPress={() => setSelectedShopId(shop.id)}
                  className={`bg-white rounded-2xl p-3 border-2 flex-row shadow-sm ${
                    isSelected ? 'border-emerald-500 bg-emerald-50/30' : 'border-transparent shadow-gray-200/50'
                  }`}
                >
                  {/* Shop Image */}
                  <Image 
                    source={{ uri: shop.image }} 
                    className="w-20 h-20 rounded-xl bg-gray-100" 
                    resizeMode="cover" 
                  />
                  
                  {/* Content */}
                  <View className="flex-1 ml-3 justify-center">
                    <View className="flex-row items-start justify-between">
                      <Text className="text-base font-bold text-gray-900 flex-1 mr-2" numberOfLines={1}>{shop.name}</Text>
                      {isSelected && (
                        <CheckCircle2 size={20} color="#10B981" />
                      )}
                    </View>
                    
                    <View className="flex-row items-center mt-1">
                      <MapPin size={12} color="#6B7280" />
                      <Text className="text-xs text-gray-500 ml-1" numberOfLines={1}>{shop.address}</Text>
                    </View>

                    <View className="flex-row items-center mt-2 gap-x-3">
                      <View className="flex-row items-center bg-yellow-50 px-1.5 py-0.5 rounded">
                        <Star size={10} color="#EAB308" fill="#EAB308" />
                        <Text className="text-xs font-bold text-yellow-700 ml-1">{shop.rating}</Text>
                      </View>
                      <Text className="text-xs font-medium text-gray-400">•</Text>
                      <Text className="text-xs font-medium text-gray-500">{shop.distance}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* DEFAULT TOGGLE */}
          <TouchableOpacity 
            activeOpacity={0.8}
            onPress={() => setIsDefault(!isDefault)}
            className="flex-row items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-8"
          >
            <View className={`w-6 h-6 rounded-md border-2 items-center justify-center mr-3 ${
              isDefault ? 'bg-emerald-500 border-emerald-500' : 'border-gray-300 bg-white'
            }`}>
              {isDefault && <Check size={14} color="white" strokeWidth={3} />}
            </View>
            <View>
              <Text className="text-base font-bold text-gray-900">Set as my default shop</Text>
              <Text className="text-xs text-gray-500 mt-0.5">We'll automatically select this shop next time</Text>
            </View>
          </TouchableOpacity>

        </ScrollView>

        {/* BOTTOM ACTIONS */}
        <View className="bg-white p-4 pt-4 border-t border-gray-100 gap-y-4">
          
          {/* PROMINENT UPLOAD PAPER LIST AREA */}
          <TouchableOpacity 
            activeOpacity={0.8}
            onPress={handleUploadList}
            className="w-full border-2 border-dashed border-emerald-400 bg-emerald-50 rounded-2xl py-6 items-center justify-center relative overflow-hidden"
          >
            <View className="bg-white p-3 rounded-full mb-2 shadow-sm border border-emerald-100">
              <Camera size={28} color="#059669" />
            </View>
            <Text className="text-emerald-800 font-bold text-lg mb-1">Upload Paper List</Text>
            <Text className="text-emerald-600/80 text-xs font-medium">Take a photo of your handwritten list</Text>
            
            {/* Decorative abstract shapes */}
            <View className="absolute -top-6 -right-6 w-16 h-16 bg-emerald-200/40 rounded-full" />
            <View className="absolute -bottom-4 -left-4 w-12 h-12 bg-emerald-200/40 rounded-full" />
          </TouchableOpacity>

          <View className="flex-row items-center">
            <View className="flex-1 h-[1px] bg-gray-200" />
            <Text className="mx-4 text-gray-400 font-bold text-xs uppercase tracking-widest">or</Text>
            <View className="flex-1 h-[1px] bg-gray-200" />
          </View>

          <TouchableOpacity 
            activeOpacity={0.8}
            onPress={handleAddItems}
            className="w-full bg-gray-900 py-3.5 rounded-xl flex-row items-center justify-center shadow-lg shadow-gray-900/20"
          >
            <Store size={20} color="white" className="mr-2" />
            <Text className="text-white font-bold text-base">Add Items Manually</Text>
          </TouchableOpacity>
          
        </View>

      </SafeAreaView>
    </View>
  );
}
