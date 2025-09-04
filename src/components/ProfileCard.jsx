import React from 'react'
import { BiBorderRadius } from 'react-icons/bi'

const ProfileCard = () => {
   const styles = {
    backgroundColor: "lightgray",
    padding: "15px",
    borderRadius: "8px", 
    color: "black"
   }
    return <div style={styles}>
        <h1>Hello World</h1>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Adipisci nulla fugiat deserunt reiciendis velit ducimus saepe repudiandae eius repellat. Voluptates consequatur aut inventore, voluptatum velit commodi odit aliquid atque accusantium?</p>
    </div>
}

export default ProfileCard