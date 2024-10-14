import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import KaotikaText from '../../components/KaotikaText';
import KaotikaBackground from '../../components/KaotikaBackground';
import { scale } from '../../utils/scaling';
import { getIngredients } from '../../../api';
import Ingredients from '../../components/Ingredients';

function LaboratoryScreen() {
  interface IngredientType {
    key: string;
    name: string;
    description: string;
    value: number;
    effects: string[];
    image: string;
    type: string;
  }
  
  const [ingredients, setIngredients] = useState<IngredientType[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true; // flag to track if component is mounted

    const fetchData = async () => {
      try {
        const data = await getIngredients();
        if (isMounted && data.success) {
          console.log("los datos finales:", JSON.stringify(data.data[0], null, 2));
          setIngredients(data.data);
          setLoaded(true);
        }
      } catch (error) {
        console.error("Error fetching ingredients:", error);
      }
    };

    fetchData();

    return () => {
      isMounted = false; // cleanup on unmount
    };
  }, []);

  const handleAdd = (ingredient) => {
    console.log(`Added ingredient: ${ingredient.name}`);
    // Logic to handle adding the ingredient to a list or cart
  };

  const handleRemove = (id) => {
    console.log(`Removed ingredient with ID: ${id}`);
    // Logic to handle removing the ingredient from a list or cart
  };

  const handleMoreInfo = (id) => {
    console.log(`More info for ingredient with ID: ${id}`);
    // Logic to show more information about the ingredient
  };

  return (
    <KaotikaBackground
      source={require('../../assets/img/backgrounds/LaboratoryBackground.png')}
    >
      <View style={styles.container}>
        <KaotikaText style={styles.titleText}>Inside Laboratory</KaotikaText>
        {loaded ? (
          <FlatList
            data={ingredients}
            renderItem={({ item }) => (
              <Ingredients
                ingredient={item}
                onAdd={handleAdd}
                onRemove={handleRemove}
                onMoreInfo={handleMoreInfo}
              />
            )}
            keyExtractor={(item) => item.key}
            contentContainerStyle={styles.scrollViewContent}
          />
        ) : (
          <KaotikaText style={styles.loadingText}>Loading ingredients...</KaotikaText>
        )}
      </View>
    </KaotikaBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: scale(20),
  },
  titleText: {
    color: 'white',
    fontSize: scale(40),
    marginBottom: scale(20),
    textShadowColor: 'black',
    textShadowOffset: { width: scale(5), height: scale(5)},
    textShadowRadius: scale(4),
  },
  scrollViewContent: {
    alignItems: 'center',
    paddingBottom: scale(20),
  },
  loadingText: {
    color: 'white',
    fontSize: scale(20),
  },
});

export default LaboratoryScreen;
