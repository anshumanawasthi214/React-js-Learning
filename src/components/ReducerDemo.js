import { useState,useReducer, useEffect } from "react";
import { useFetchData } from "../hooks/useFetchData";

var initialState={likes:0,dislikes:0};


 function reducer(state,action){
        switch(action.type){
            case 'likes':
                return {likes:parseInt(state.likes)+1,dislikes:state.dislikes};
            case 'dislikes':
                return {dislikes:parseInt(state.dislikes)+1,likes:state.likes};
        }
    }


export default function ReducerDemo(){

    const [state,dispatch]=useReducer(reducer,initialState);
    const{data}=useFetchData("https://fakestoreapi.com/products/3");

   

   
    function handleLikeClick(){
        dispatch({type:'likes'});
    }

     function handleDislikeClick(){
        dispatch({type:'dislikes'});
    }

     // Show loading while data is undefined
    if (!data) return <p>Loading...</p>;


    return (
        <div className="container-fluid">
            <h2>Product Details</h2>
            {
                data.title
            }
            <div className="card p-1" style={{width:'300px'}}>
                <img src={data.image} className="card-img-top" height="160px"/>
                <div className="card-header">
                    <p>{data.title}</p>
                </div>
                <div className="card-footer">
            [{state.likes}]<button className="btn btn-primary" onClick={handleLikeClick}><span className="bi bi-hand-thumbs-up"></span></button>
            [{state.dislikes}]<button className="btn btn-danger" onClick={handleDislikeClick}><span className="bi bi-hand-thumbs-down"></span></button>
                </div>
            </div>
            <h2>Likes Counter - {state.count}</h2>
           
        </div>
    )
}