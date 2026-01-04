import supabase from "./config.js";

const email = document.getElementById("loginE")
const pass = document.getElementById("loginP")
const login = document.getElementById("loginform")

async function loginf(e) {
    e.preventDefault()
    console.log(email.value , pass.value)

    try {
         const { data, error } = await supabase.auth.signInWithPassword({
  email: email.value,
  password: pass.value,
})

if(error){
    console.log(error)
}

else {

    console.log("login successfully")
    window.location.href = "./profile.html"
}

    } catch (error) {
       console.log(error) 
    }

}


login.addEventListener("submit" , loginf)