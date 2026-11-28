import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ICharacter } from "../types/character";
import { CharacterCard } from "../components/CharacterCard/CharacterCard";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { client } from "../api";
import { useGetCharacters } from "../hooks/requests/useGetCharacters";

type HomeNavigation = NavigationProp<{ Character: { id: string } }>;

export const HomeScreen = () => {
    const navigation = useNavigation<HomeNavigation>();
    const { characters, error, handleLoadMore, handleRefresh, isLoading, isFetchingMore, isRefreshing } = useGetCharacters(client);

    if (isLoading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator />
            </View>
        );
    }

    if (error && characters.length === 0) {
        return (
            <View style={styles.container}>
                <Text>Ошибка</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={characters}
                renderItem={({ item }: { item: ICharacter }) => (
                    <TouchableOpacity onPress={() => navigation.navigate('Character', { id: item.id })}>
                        <CharacterCard character={item} />
                    </TouchableOpacity>
                )}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.2}
                refreshing={isRefreshing}
                onRefresh={handleRefresh}
                ListFooterComponent={isFetchingMore ? <ActivityIndicator /> : null}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingInline: 24,
        paddingBlock: 40,
        gap: 12,
    },
})
