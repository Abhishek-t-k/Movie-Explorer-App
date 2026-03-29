import React, { useEffect, useState } from "react";
import {View,Text,StyleSheet,Dimensions} from 'react-native';
import { ScrollView } from "react-native-gesture-handler";
import { Image } from "react-native";
import {getMovieById,getposter} from '../services/MovieServices';
import ItemSeperator from "../components/itemSeperator";
import Video from 'react-native-video'; 

const {height,width}= Dimensions.get('screen');
const setheight = (h)=>(height/100)*h;
const setwidth = (w)=>(width/100)*w;

const MovieScreen = ({route,navigation})=>{
    const {movieId}=route.params;
    const [movie,setMovie]=useState({});
    useEffect(()=>{
        getMovieById(movieId).then((res)=>{
            setMovie(res.data);
        })
    },[])
  return(
    <ScrollView>
        <View style={styles.moviePosterImageContainer}>
            <Image style={styles.moviePosterImage} resizeMode="cover" source={{uri:getposter(movie.backdrop_path)}}/>
        </View>
        <ItemSeperator height={setheight(37)}/>
        <Text>{movie.title}</Text>
        <View style={styles.container}>
      <Video
        source={{ uri: "https://www.w3schools.com/html/mov_bbb.mp4" }}
        style={styles.video}
        controls
        resizeMode="contain"
      />
    </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
    container :{
        flex:1,
    },
    moviePosterImageContainer:{
        height:setheight(35),
        width:setwidth(145),
        alignSelf:'center',
        position:'absolute',
        left:setwidth((100-145)/2),
        top:0,
        borderBottomRightRadius:300,
        borderBottomLeftRadius:300,
        elevation:8
    },
    moviePosterImage:{
        borderBottomRightRadius:300,
        borderBottomLeftRadius:300,
        height:setheight(35),
        width:setwidth(145),
    },
     video: { width: "100%", height: 300 }
})
export default MovieScreen;