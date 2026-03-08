import React from 'react'

function Test({name}){
    return(
        <h1>hello,{name}</h1>
        )
}
export default Test

function Test({priority,id,title}){
    const getColor=()=>{
        if(priority==='high'){return 'red'}
        if(priority==='medium'){return 'orange'}
        else {return 'green'}
    }
    return(
        <div>
            <h3>ID:{id}</h3>
            <h3>title:{title}</h3>
            <h3 style={{
                background:getColor()
            }}>priority:{priority}</h3>
        </div>

    )
}
export default Test