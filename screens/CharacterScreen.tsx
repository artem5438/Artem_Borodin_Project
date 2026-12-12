import { RouteProp, useRoute } from "@react-navigation/native";
import { ActivityIndicator, Button, Image, StyleSheet, Text, View } from "react-native";
import { client } from "../api";
import { useGetCharacter } from "../hooks/requests/useGetCharacter";
import { useNotifications } from "../hooks/requests/useNotifications";

type CharacterRoute = RouteProp<{ Character: { id: string } }, "Character">;

export const CharacterScreen = () => {
    const route = useRoute<CharacterRoute>();
    const { character, loading, error } = useGetCharacter(client, route.params.id);
    const { handleNotification } = useNotifications();

    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator />
            </View>
        );
    }

    if (error || !character) {
        return (
            <View style={styles.container}>
                <Text>Ошибка</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Image source={{ uri: character.image ?? undefined}} style={styles.image} />
            <Text style={styles.name}>{character.name}</Text>
            <Text style={styles.text}>Статус: {character.status}</Text>
            <Text style={styles.text}>Вид: {character.species}</Text>
            <Text style={styles.text}>Пол: {character.gender}</Text>
            <Text style={styles.text}>Происхождение: {character.origin?.name}</Text>
            <Text style={styles.text}>Местоположение: {character.location?.name}</Text>
            <View style={styles.button}>
                <Button title="Напомнить о персонаже" onPress={() => handleNotification(route.params.id)} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        paddingTop: 40,
    },
    image: {
        width: 200,
        height: 200,
        borderRadius: 100,
    },
    name: {
        fontSize: 24,
        fontWeight: "bold",
        marginTop: 16,
        marginBottom: 8,
    },
    text: {
        fontSize: 16,
        marginTop: 4,
    },
    button: {
        marginTop: 16,
    },
});
