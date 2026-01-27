import React, { useState, useEffect } from 'react'
//hey

const getLocalData=()=>{
    const lists=localStorage.getItem('mytodolist')
    if(lists){
        return JSON.parse(lists)
    }
    else{
        return []
    }
}

const Todo = () => {
    const [inputdata,setinputdata]=useState("")
    const [items,setitems]=useState(getLocalData())
    const [iseditItem,seteditItem]=useState(null)
    const [toggles,settoggle]=useState(false)
    const additem=()=>{
        if(!inputdata){
            alert("fill the data...")
        }
        else if(toggles && iseditItem){
            const updatedItems = items.map((item)=>{
                if(item.id === iseditItem){
                    return { ...item, name: inputdata }
                }
                return item
            })
            setitems(updatedItems)
            setinputdata("")
            seteditItem(null)
            settoggle(false)
        }
        else{
            const newInputdata={
                id:new Date().getTime().toString(),
                name:inputdata,
            }
            setitems([...items,newInputdata])
            setinputdata("")
        }
    }

    useEffect(()=>{
        localStorage.setItem('mytodolist', JSON.stringify(items))
    },[items])

const editItem=(index)=>{
    const item_to=items.find((e)=> e.id===index)
    if(!item_to) return
    setinputdata(item_to.name)
    seteditItem(item_to.id)
    settoggle(true)
}

   const deleteItem=(index)=>{
const updatedItem=items.filter((e)=>{
    return e.id!==index
   
})
setitems(updatedItem)
 
   }
   const removeAll=()=>{
    setitems([])
   }
  return (
    <>
    <div className="main-div">
        <div className="child-div">
          <figure>
            <img src="image.svg" alt="" />
            <figcaption>Add your list</figcaption>
            </figure>
                        <div className="addItems">
                            <input type="text" placeholder='Add item' className='form-control' value={inputdata} 
                            onChange={(e)=>setinputdata(e.target.value)}/>
{
        toggles ?(
        <i className=" far fa-edit add-btn" onClick={additem} ></i>
        ):(
        <i className="add-btn fa fa-plus-circle" onClick={additem}></i>   
)}       
                        </div>
            <div className="showItems">
                {
                    items.map((e)=>{
return <div className="eachItem" key={e.id}>
                    <h3>{e.name}</h3>
                    <div className="todo-btn">
                        <i className=" far fa-edit add-btn" onClick={()=>editItem(e.id)} ></i>
                        <i className="far fa-trash-alt add-btn" onClick={()=>deleteItem(e.id)}  ></i>
                    </div>
                </div>
                    })
                }
               
            </div>
          <div className="showItems">
            <button className='btn effect04' data-sm-link-text="REMOVE ALL" onClick={removeAll}>
                <span>CHECK LIST</span>
                </button>
            </div>
        </div>
      </div>
    </>
    
  )
}

export default Todo
