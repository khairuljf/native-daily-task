import {FlatList, Text, View,} from "react-native";
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import '../global.css';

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
            <SafeAreaView>

                <FlatList
                    data={listData}
                    renderItem={({item}) => <Item title={item.title} />}
                    keyExtractor={item => item.id}
                />
            </SafeAreaView>


        </SafeAreaProvider>


    );
}
