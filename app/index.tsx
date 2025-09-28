import {FlatList, Text, View, StyleSheet, TouchableOpacity, TextInput} from "react-native";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

type TListData = {
    id:string;
    title: string;
}

export default function Index() {

    const listData:TListData[] = [
        { id: '1', title: 'First Item' },
        { id: '2', title: 'Second Item' },
        { id: '3', title: 'Third Item' },
    ];

    const Item = ({title}: Omit<TListData, "id">) => (
        <View >
            <Text >{title}</Text>
        </View>
    );

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <TouchableOpacity onPress={() => {
                    //
                }}>
                    <TextInput placeholder={"Search here"} style={styles.searhBar} />
                </TouchableOpacity>
                <FlatList
                    className="p-5 khairul"
                    data={listData}
                    renderItem={({item}) => <Item title={item.title} />}
                    keyExtractor={item => item.id}
                />
            </SafeAreaView>


        </SafeAreaProvider>


    );
}

const styles = StyleSheet.create({

    container: {
        display: "flex",
        backgroundColor: "gray",
        color: "black",
        padding:20,
        height: "100%",
    },
    searhBar:{
        padding: 10,
        borderColor: "red",
    }

})
