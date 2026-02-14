import { View , TextInput, Button, StyleSheet ,Text, FlatList,TouchableOpacity,Image} from "react-native";
import{useState, useEffect} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"
type Book = {
    id : string,
    name: string,
    price: string
    Image: string
}
export default function Home() {
    const [allBook, setAllBook] = useState<Book[]>([])

    useEffect(() => {
        loadBook()
    }, [allBook])

    async function loadBook() {
        const data = await AsyncStorage.getItem("book")
        if (data !== null) {
            setAllBook(JSON.parse(data))
        }
    }

    async function removeBook(id:string) {
        const newBook = allBook.filter((_, i) => _.id != id)
        await AsyncStorage.setItem("book", JSON.stringify(newBook))
        setAllBook(newBook)
    }

    return (
        <View>
            <FlatList
            data={allBook}
            keyExtractor={(item)=> item.id.toString()}
            renderItem={({item})=>(
                <View>
                    <Image 
                    source ={{uri:item.Image}}
                    style={mystyle.Image}
                    />
                
                    <Text style={{fontSize:20}}> รหัส : {item.id}</Text>
                    <Text style={{fontSize:20}}> ชุดเครื่องเขียน : {item.name}</Text>
                    <Text style={{fontSize:20}}> ราคา : {item.price}</Text>
                    
                </View>
            )}
            />
        </View>
    )
}

const mystyle = StyleSheet.create({
    input:{
        width:"80%",
        borderWidth: 1
    },
       
    Image:{
        width:430,
        borderWidth:1,
        height:330,
        
    }
})
