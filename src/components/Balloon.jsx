import { useState } from "react";
import { motion } from "framer-motion";

function Balloon({ color, image, message }) {

  const [popped, setPopped] = useState(false);

  return (

    <>
      {!popped ? (

        <motion.div

          whileHover={{scale:1.1}}

          animate={{
            y:[0,-20,0]
          }}

          transition={{
            repeat:Infinity,
            duration:2
          }}

          onClick={()=>setPopped(true)}

          style={{
            width:'120px',
            height:'150px',
            background:color,
            borderRadius:'50%',
            margin:'30px',
            position:'relative',
            cursor:'pointer'
          }}
        >

          <div style={{
            width:'2px',
            height:'100px',
            background:'#555',
            position:'absolute',
            left:'50%',
            bottom:'-100px'
          }} />

        </motion.div>

      ) : (

        <motion.div

          initial={{scale:0}}
          animate={{scale:1}}

          style={{
            width:'250px',
            background:'white',
            padding:'15px',
            borderRadius:'20px',
            boxShadow:'0 10px 20px rgba(0,0,0,0.1)'
          }}
        >

          <img
            src={image}
            alt=''

            style={{
              width:'100%',
              borderRadius:'15px'
            }}
          />

          <p style={{
            marginTop:'10px',
            textAlign:'center',
            color:'#444'
          }}>
            {message}
          </p>

        </motion.div>

      )}
    </>

  )
}

export default Balloon