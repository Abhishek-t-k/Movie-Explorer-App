import React, { useState } from "react";
import {View,Text,StyleSheet, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { Image } from "react-native";
import { TouchableNativeFeedback } from "react-native";
import { ImageBackground } from "react-native";
import {getposter} from '../services/MovieServices';
const MovieCard = ({ title, language, voteAverage, votecount, poster,size,onpress})=>{
    const [liked,setLiked]=useState(false);
    const [votecountValue,setVotecountValue]=useState(votecount);
    return(
        <TouchableOpacity activeOpacity={0.9} onPress={onpress}>
            <ImageBackground source={{ uri: getposter(poster)}} imageStyle={{borderRadius:12}} style={{...styles.container,width:230*size,height:340*size}}>
                <View style={{...styles.imdbcontainer,paddingVertical:3*size}}>
                   <Image source={require('../images/icons8-imdb-48.png')} resizeMode="cover" style={{...styles.imdbimage,height:20*size,width:50*size}}/>
                   <Text style={{...styles.imdbtext,marginRight:5*size,fontSize:14*size}}>{voteAverage.toFixed(1)}</Text>
                </View>
                <View>
                    <TouchableNativeFeedback 
                    onPress={()=>{setLiked(!liked); setVotecountValue(liked?votecountValue-1:votecountValue+1)}}>
                        <Icon name="heart" size={25*size} color={liked?"red":"white"} solid={liked?true:false} style={{position: "absolute",top:260,left:20}} />
                    </TouchableNativeFeedback>
                </View>
            </ImageBackground>
            <View>
                <Text style={{...styles.movieTitle,width:230*size,}} numberOfLines={3}>{title}</Text>
                <View style={styles.movieSubtitleContainer}>
                    <Text style={styles.movieSubtitle}>{language}</Text>
                    <View style={styles.rowAndCenter}>
                        <Icon name="heart" size={30*size} color="red" solid={true} style={{marginRight:5*size}}/>
                        <Text style={{fontSize:12*size}}>{votecountValue}</Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    )
}
const styles = StyleSheet.create({
    container :{
        height:340,
        width:230,
        borderRadius:12,
        elevation:5,
        marginVertical:2
    },
    movieTitle :{
        color:'black',
        paddingVertical:2,
        marginTop:5,
        width:230
    },
    movieSubtitleContainer :{
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between'
    },
    movieSubtitle :{
        fontSize:12,
        color:'black'
    },
    rowAndCenter :{
        flexDirection:'row',
        alignItems:'center'
    },
    imdbcontainer:{
        flexDirection:'row',
        alignItems:'center',
        alignSelf:'flex-end',
        backgroundColor:'#DAA520',
        borderBottomLeftRadius:5,
        borderTopRightRadius:12,
        paddingVertical:3,
    },
    imdbimage:{
        height:20,
        width:50,
        borderBottomLeftRadius:5,
    },
    imdbtext:{
        marginRight:5,
        color:'red',
    }

})

MovieCard.defaultprops = {
    size:1
}
export default MovieCard;