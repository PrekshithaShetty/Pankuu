import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Home() {

  const navigate = useNavigate();

  return (

    <div style={styles.container}>

      <motion.h1
        initial={{scale:0}}
        animate={{scale:1}}
        transition={{duration:1}}
        style={styles.title}
      >
        Pankuu 💖
      </motion.h1>

      <p style={styles.text}>
        A special surprise made with love ✨
      </p>

      <motion.button
        whileHover={{scale:1.1}}
        whileTap={{scale:0.9}}
        style={styles.button}
        onClick={()=>navigate('/surprise')}
      >
        Open Surprise 🎁
      </motion.button>

    </div>

  )
}

const styles = {

  container:{
    minHeight:'100vh',
    display:'flex',
    flexDirection:'column',
    justifyContent:'center',
    alignItems:'center',
    background:'linear-gradient(to bottom,#ffd6e7,#fff)'
  },

  title:{
    fontSize:'5rem',
    color:'#e91e63'
  },

  text:{
    marginTop:'20px',
    color:'#555',
    fontSize:'1.2rem'
  },

  button:{
    marginTop:'40px',
    padding:'18px 40px',
    border:'none',
    borderRadius:'50px',
    background:'#e91e63',
    color:'white',
    fontSize:'1rem',
    boxShadow:'0 10px 20px rgba(0,0,0,0.1)'
  }

}

export default Home