import React from "react";
import {TouchableOpacity,Text,StyleSheet,Dimensions} from 'react-native';

const {height,width}= Dimensions.get('screen');
const setwidth = (w)=>(width/100)*w;
const GenreCard = ({genrename,active, onpress})=>{
    return(
        <TouchableOpacity style={{...style.container,backgroundColor:active?'blue':'white'}} activeOpacity={0.5} onPress={()=>onpress(genrename)} >
            <Text style={{...style.genretext,color:active?'white':'blue'
            }}>{genrename}</Text>
        </TouchableOpacity>
    )
}
const style =StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        borderRadius:5,
        backgroundColor:'white',
        paddingVertical:8,
        elevation:3,
        marginVertical:2,
        width:setwidth(25),
    },
    genretext:{
        fontSize:14,
        fontWeight:'bold'
    }
})
export default GenreCard;