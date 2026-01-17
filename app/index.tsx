import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function Home() {
    const [value, setValue] = useState("")
    const [animalName, setAnimalName] = useState("")

    // เมื่อเปิดแอปให้ฟังชั่น loadAnimal ทำไง
    useEffect(() => {
        loadAnimal()
    }, [])

    // สั่งให้บันทึก
    async function saveAnimal() {
        await AsyncStorage.setItem("animal", value)
        setAnimalName(value)
        setValue("")
    }

    // สั่งให้โหลด
    async function loadAnimal() {
        const a = await AsyncStorage.getItem("animal")
        // setAnimalName(a!.toString())
        if(a == ""){
            setAnimalName("ยังไม่ได้บันทึกค่า")
        }else{
            setAnimalName(a!)
        }
    }

    // สั่งให้ลบ
    async function removeAnimal() {
        await AsyncStorage.removeItem("animal")
        setAnimalName("")
    }

    return (
        <View style={myStyles.container}>
            {/* แสดงข้อความ */}
            <Text>
                Animal :{animalName}
            </Text>

            {/* กรอกคำ */}
            <TextInput style={myStyles.input} value={value} onChangeText={setValue} />

            {/* ปุ่มกดบันทึก */}
            <TouchableOpacity style={myStyles.button} onPress={saveAnimal}>
                <Text>Save</Text>
            </TouchableOpacity>

            {/* ปุ่มลบ */}
            <TouchableOpacity style={myStyles.button} onPress={removeAnimal}>
                <Text>Del</Text>
            </TouchableOpacity>
        </View>
    )
}

const myStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    input: {
        borderWidth: 1,
        width: "80%"
    },
    button: {
        marginTop: 10,
        backgroundColor: "skyblue",
        padding: 8,
        borderRadius: 5,
    }

})