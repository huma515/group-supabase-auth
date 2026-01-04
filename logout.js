import supabase from "./config.js";

async function logout(e) {
    // e.preventDefault()


const { error } = await supabase.auth.signOut()

if(error){


    console.log(error)
}
 else{

    window.location.href = "./index.html"
 }



}

window.logout = logout;
