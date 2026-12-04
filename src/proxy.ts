import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";


export async function proxy(req: NextRequest) {


console.log(
"🔥 PROXY RUNNING:",
req.nextUrl.pathname
);



let response = NextResponse.next();



const supabase = createServerClient(

process.env.NEXT_PUBLIC_SUPABASE_URL!,

process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,

{

cookies:{

getAll(){

return req.cookies.getAll();

},

setAll(cookies){


cookies.forEach(({name,value})=>{

req.cookies.set(
name,
value
);

});


response =
NextResponse.next();



cookies.forEach(
({name,value,options})=>{


response.cookies.set(
name,
value,
options
);


});


}


}


}

);





if(
req.nextUrl.pathname.startsWith("/admin")
){


const {
data:{
user
}
}=await supabase.auth.getUser();



if(!user){


return NextResponse.redirect(

new URL(
"/login?role=admin",
req.url
)

);


}


}



return response;


}





export const config={

matcher:[
"/admin/:path*"
]

};