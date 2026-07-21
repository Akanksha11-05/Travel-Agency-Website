import React,{useState} from "react";


const Signin=({
switchForm
})=>{


const [form,setForm]=useState({

name:"",
email:"",
phone:"",
password:"",
confirmPassword:""

});



const handleChange=(e)=>{

setForm({
...form,
[e.target.name]:e.target.value
})

}



const submit=(e)=>{

e.preventDefault();


if(form.password!==form.confirmPassword){

alert("Password not match");
return;

}


localStorage.setItem(
form.email,
JSON.stringify(form)
);



alert("Account Created Successfully 🎉");


switchForm();


}




return(

<form 
onSubmit={submit}
className="space-y-4"
>


{
["name","email","phone","password","confirmPassword"]
.map((item)=>(

<input
key={item}
type={
item.includes("password")
?
"password"
:
"text"
}
name={item}
placeholder={item}
value={form[item]}
onChange={handleChange}
className="
w-full
border
p-3
rounded-xl
"
/>


))
}



<button
className="
w-full
bg-blue-600
text-white
py-3
rounded-xl
"
>

Create Account

</button>


<p className="text-center">

Already have account?

<button
type="button"
onClick={switchForm}
className="text-blue-600 ml-2"
>

Login

</button>

</p>



</form>

)

}


export default Signin;