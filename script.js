import supabase from "./config.js";

const name = document.getElementById("userN")
const email = document.getElementById("email")
const pass = document.getElementById("password")
const singup = document.getElementById("singup")


async function singupform(e) {
   
    e.preventDefault()
    console.log(email.value , pass.value)
    try {
        const { data, error } = await supabase.auth.signUp({
  email:  email.value,
  password: pass.value,
})
 if(data){
    console.log(data)
    window.location.href = "./login.html"
 }


    } catch (error) {
        console.log(error)
    }



}

singup.addEventListener("submit" , singupform)