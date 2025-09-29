import { Ionicons } from '@expo/vector-icons';
import { Checkbox } from 'expo-checkbox';
import { useState } from 'react';
import { FlatList, KeyboardAvoidingView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

type TListData = {
    id:string;
    title: string;
    isDone: boolean;
}

export default function Index() {

    


    const listData:TListData[] = [
        { id: '1', title: 'First Item', isDone:false },
        { id: '2', title: 'Second Item', isDone:false },
        { id: '3', title: 'Third Item', isDone:false },
    ];

    const [dailyTasks, setDailyTasks] = useState<TListData[]>(listData);

    const hangleDelete = (id:string) => {    
        setDailyTasks(dailyTasks.filter(task => task.id !== id));
    }

    const handleDone = (id:string) => {
        setDailyTasks(dailyTasks.map(task => task.id === id ? { ...task, isDone: !task.isDone } : task));
    }

    const handleAddTask = () => {
        console.log("add task");
    }

    const Item = ({item}: { item: TListData }) => (
        <View style={styles.signleItem} >
            <View style={styles.itemText}>
                <Checkbox value={item?.isDone} onValueChange={() => handleDone(item?.id)} />
                <Text >{item?.title}</Text>
            </View>
            <Ionicons name="trash" color='red' size={16}  onPress={() => hangleDelete(item?.id)} />
        </View>
    );

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                
               
                <View style={styles.searchBar}>
                    <Ionicons name="search" style={styles.searchIcon} size={20} color="#FFC107" />
                    <TextInput placeholderTextColor="#fff" placeholder={"Search here"} style={styles.searchInput} clearButtonMode="always" />
                </View>
                <TouchableOpacity onPress={() => {
                    //
                }}>

                </TouchableOpacity>
                <FlatList
                    data={dailyTasks}
                    renderItem={({item}) => <Item item={item} />}
                    keyExtractor={item => item.id}
                />

                <KeyboardAvoidingView behavior="padding" style={{position:"absolute", bottom:20, right:20, width:"100%"}}>
                    <View>
                        <Ionicons name="add-circle" style={styles.searchIcon} size={20} color="#FFC107" onPress={() => handleAddTask() } />
                    </View>
                </KeyboardAvoidingView>

                
                {
                    dailyTasks.length === 0 && (
                        <View style={{display:"flex", height:"100%", justifyContent:"center", alignItems:"center", marginTop:20}}>
                            <Text style={{textAlign:"center", marginTop:20, fontSize:25, color:"white"}}>Your daily tasks are empty!</Text>
                            <Text style={{textAlign:"center", marginTop:20, fontSize:25, color:"white"}}>Sit back and relax</Text>
                        </View>
                    )
                }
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

    signleItem:{
        paddingTop:8,
        paddingBottom:8,
        paddingLeft:10,
        paddingRight:20,
        backgroundColor:"white",
        marginBottom:5,
        borderRadius:5,
        display:"flex",
        flexDirection:"row",
        justifyContent:"space-between",
    },
    itemText:{
        display:"flex",
        flexDirection: "row",
        gap:10
    },
    searchBar:{
        display:"flex",
    },
    searchIcon:{
      position: "absolute",
        top:10,
        left:10
    },
    searchInput:{
        padding: 10,
        color: "white",
        borderWidth: 1,
        borderRadius: 4,
        marginBottom:10,
        paddingLeft:40,
        borderColor:"#fff",
    },


})
