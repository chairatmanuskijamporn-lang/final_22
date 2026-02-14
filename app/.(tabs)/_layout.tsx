import { Tabs } from "expo-router";
import{Ionicons} from "@expo/vector-icons"

export default function Layout(){
    return(
        <Tabs>
            <Tabs.Screen
            name="index"
            options={{
                title:"หน้าแรก",
                tabBarIcon:() => (
                    <Ionicons name="home" size={20} color="black" />
                )
                    
                }}
            />
            <Tabs.Screen
            name="add"
            options={{
                title:"หน้ากรอก",
                tabBarIcon:() => (<Ionicons name="add" size={20} color="black" />)
            }}
            />

            <Tabs.Screen
            name="deletebut"
            options={{
                title:"หน้าลบ",
                tabBarIcon:() => (<Ionicons name="trash" size={20} color="black" />)
            }}
            />
        </Tabs>
    )
}