function Message() {

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.title}>
          Happy Mother's Day 💖
        </h1>

        <p style={styles.message}>

          Dear Maa 🌸

          <br /><br />

          Thank you for always supporting me,
          loving me, caring for me,
          and standing beside me in every situation.

          <br /><br />

          Your love, sacrifices, and strength
          mean everything to me.

          <br /><br />

          I am truly lucky to have you in my life 💕

          <br /><br />

          No matter how much I grow,
          I will always be your little child ✨

          <br /><br />

          Love you forever Maa ❤️

        </p>

        <h2 style={styles.sign}>
          — Your Loving Child 💖
        </h2>

      </div>

    </div>

  )
}

const styles = {

  container:{
    minHeight:'100vh',
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
    background:'linear-gradient(to bottom,#ffe0ec,#fff)',
    padding:'20px'
  },

  card:{
    background:'white',
    maxWidth:'700px',
    padding:'50px',
    borderRadius:'25px',
    boxShadow:'0 10px 30px rgba(0,0,0,0.1)',
    textAlign:'center'
  },

  title:{
    color:'#e91e63',
    marginBottom:'30px',
    fontSize:'3rem'
  },

  message:{
    color:'#555',
    lineHeight:'2',
    fontSize:'1.1rem'
  },

  sign:{
    marginTop:'30px',
    color:'#e91e63'
  }

}

export default Message