import Balloon from "../components/Balloon";

import photo1 from "../assets/photo1.jpg";
import photo2 from "../assets/photo2.jpg";
import photo3 from "../assets/photo3.jpg";
import photo4 from "../assets/photo4.jpg";

function Surprise() {

  const balloons = [

    {
      color:'#ff006e',
      image:photo1,
      message:'You are my happiness 💖'
    },

    {
      color:'#8338ec',
      image:photo2,
      message:'Love you forever 🌸'
    },

    {
      color:'#3a86ff',
      image:photo3,
      message:'Thank you for everything ✨'
    },

    {
      color:'#fb5607',
      image:photo4,
      message:'You mean the world to me 💕'
    }

  ]

  return (

    <div style={styles.container}>

      <h1 style={styles.title}>
        Pop the Balloons 🎈
      </h1>

      <div style={styles.grid}>

        {balloons.map((item,index)=>(

          <Balloon
            key={index}
            color={item.color}
            image={item.image}
            message={item.message}
          />

        ))}

      </div>

    </div>

  )
}

const styles = {

  container:{
    minHeight:'100vh',
    padding:'40px',
    background:'#fff1f4'
  },

  title:{
    textAlign:'center',
    color:'#e91e63',
    marginBottom:'40px'
  },

  grid:{
    display:'flex',
    flexWrap:'wrap',
    justifyContent:'center'
  }

}

export default Surprise