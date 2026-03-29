import React, { useEffect, useState } from "react";
import {View,Text,StyleSheet,ScrollView,FlatList} from 'react-native';
import Colors from '../constants/Colors';
import { StatusBar } from 'react-native';
import GenreCard from "../components/GenreCard";
import  ItemSeperator from "../components/itemSeperator";
import MovieCard from "../components/MovieCard";
import {getNowPlayingMovies,getUpcomingMovies,getGenres} from '../services/MovieServices';


const HomeScreen = ({navigation})=>{

    const [activeGenre,setActiveGenre]=useState("All")
    const [nowPlayingMovies,setNowPlayingMovies]=useState([]);
    const [upcomingMovies,setUpcomingMovies]=useState([]);
    const [genreList,setGenreList]=useState([{id:0,name:"All"}]);
    useEffect(()=>{
        getNowPlayingMovies().then((res)=>{
            setNowPlayingMovies(res.data.results);
        });
        getUpcomingMovies().then((res)=>{
            setUpcomingMovies(res.data.results);
        });
        getGenres().then((res)=>{
            setGenreList([...genreList,...res.data.genres]);
        })
    },[])
  return(
    <ScrollView Style={styles.container}>
        <StatusBar style='auto' translucent={false} backgroundColor={Colors.BASIC_BACKGROUND}/>
        <View style={styles.headerContainer}>
            <Text style={styles.headerTitle}>Now Showing</Text>
            <Text style={styles.headerSubtitle}>VIEW ALL</Text>
        </View>
        <View style={styles.genreListContainer}>
            <FlatList 
            data={genreList} 
            horizontal 
            keyExtractor={(item)=>item.id.toString()} 
            ItemSeparatorComponent={()=> <ItemSeperator width={20}/>}
            ListHeaderComponent={()=><ItemSeperator width={20}/>}
            ListFooterComponent={()=><ItemSeperator width={20}/>}
            showsHorizontalScrollIndicator={false}
            renderItem={({item})=>(
            <GenreCard 
            genrename={item.name} 
            active={item.name===activeGenre? true:false}
            onpress={(item)=>setActiveGenre(item)}
            />
            )}
            />
        </View>
        <View>
            <FlatList
            nestedScrollEnabled={true}
            data={nowPlayingMovies}
            horizontal
            keyExtractor={(item)=>item.id.toString()}
            ItemSeparatorComponent={()=> <ItemSeperator width={20}/>}
            ListHeaderComponent={()=><ItemSeperator width={20}/>}
            ListFooterComponent={()=><ItemSeperator width={20}/>}
            showsHorizontalScrollIndicator={false}
            renderItem={({item})=>(
                <MovieCard title={item.title} language={item.original_language} voteAverage={item.vote_average} votecount={item.vote_count} poster={item.poster_path} size={1} onpress={()=>navigation.navigate("Movie",{movieId: item.id})}/>
            )}
            />
        </View>
        <View style={styles.headerContainer}>
            <Text style={styles.headerTitle}>Coming Soon</Text>
            <Text style={styles.headerSubtitle}>VIEW ALL</Text>
        </View>
         <View>
            <FlatList
            nestedScrollEnabled={true}
            data={upcomingMovies}
            horizontal
            keyExtractor={(item)=>item.id.toString()}
            ItemSeparatorComponent={()=> <ItemSeperator width={20}/>}
            ListHeaderComponent={()=><ItemSeperator width={20}/>}
            ListFooterComponent={()=><ItemSeperator width={20}/>}
            showsHorizontalScrollIndicator={false}
            renderItem={({item})=>(
                <MovieCard title={item.title} language={item.original_language} voteAverage={item.vote_average} votecount={item.vote_count} poster={item.poster_path} size={0.7} onpress={()=>navigation.navigate("Movie",{movieId: item.id})}/>
            )}
            />
        </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
    container :{
        flex:1,
        backgroundColor: Colors.BASIC_BACKGROUND
    },
    headerContainer :{
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        paddingHorizontal:20,
        paddingVertical:30
    },
    headerTitle :{
        fontSize:28,
    },
    headerSubtitle :{
        fontSize:14,
        color:'blue'
    },

    genreListContainer :{
        paddingVertical:10
    }
})
export default HomeScreen