import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { db } from "@/db";
import { profiles } from "@/db/schema";
import { eq } from "drizzle-orm";


export async function GET(){

const supabase =
await createSupabaseServerClient();


if(!supabase){

return NextResponse.json({
role:null
});

}



const {
data:{
user
}

}=await supabase.auth.getUser();



if(!user){

return NextResponse.json({
role:null
});

}



const profile =
await db.query.profiles.findFirst({

where:(profiles,{eq})=>
eq(
profiles.userId,
user.id
)

});



return NextResponse.json({

role:
profile?.role || "participant"

});


}