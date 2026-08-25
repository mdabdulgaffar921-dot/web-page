import React, { useState } from 'react'

const Formtext = () => {

    let [username, setusername] = useState("")
    let [email, setemail] = useState("")
    let [password, setpassword] = useState("")

    function forsubmit(submitform){
        submitform.preventDefault()
        
        
        let userinformation = {
            Username : username,
            email : email,
            password : password
        }
        // console.log(userinformation);
    }

  return (
    <div>
        <h1>User Information</h1>
        <form action="" onSubmit={forsubmit}>
            <label htmlFor="">Username</label>
            <br />
            <input type="text" value={username} onChange={(submit) => setusername(submit.target.value)}/>
            <br />
            <label htmlFor="">Email</label>
            <br />
            <input type="email" value={email} onChange={(submit) => setemail(submit.target.value)}/>
            <br />
            <label htmlFor="">Password</label>
            <br />
            <input type="password" value={password} onChange={(submit) => setpassword(submit.target.value)}/>
            <br />      
            <button>Submit</button>
        </form>
    </div>
  )
}

export default Formtext