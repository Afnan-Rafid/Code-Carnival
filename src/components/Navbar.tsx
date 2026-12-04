"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useScroll,
  useSpring,
  AnimatePresence,
} from "framer-motion";

import {
  Menu,
  X,
  Sun,
  Moon,
  UserPlus,
  LogIn,
  ChevronDown,
} from "lucide-react";

import { BrandLogo } from "./BrandLogo";
import { useTheme } from "./Providers";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";


const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Overview", href: "/#overview" },
  { label: "Schedule", href: "/schedule" },
  { label: "Rules", href: "/rules" },
  { label: "Registration", href: "/register" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "Committee", href: "/committee" },
  { label: "FAQ", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];


export function Navbar() {
  const [teamName,setTeamName] = useState("");
  const pathname = usePathname();
  const [hasTeam,setHasTeam] = useState(false);
  const {
    theme,
    toggleTheme
  } = useTheme();


  const [mobileOpen,setMobileOpen] =
  useState(false);


  const [scrolled,setScrolled] =
  useState(false);


  const [userName,setUserName] =
  useState("");


  const [menuOpen,setMenuOpen] =
  useState(false);



  const {
    scrollYProgress
  } = useScroll();


  const scaleX =
  useSpring(scrollYProgress,{
    stiffness:200,
    damping:30,
    restDelta:0.001,
  });



  useEffect(()=>{

    const onScroll=()=>{

      setScrolled(window.scrollY>16);

    };


    onScroll();


    window.addEventListener(
      "scroll",
      onScroll,
      {
        passive:true
      }
    );


    return()=>{

      window.removeEventListener(
        "scroll",
        onScroll
      );

    };


  },[]);





  // Supabase User Check

// Session Check

  useEffect(()=>{

    let mounted = true;


    const checkSession = async()=>{

      try{


        const sessionRes =
          await fetch("/api/auth/session");


        if(sessionRes.ok){

          const sessionData =
            await sessionRes.json();


          if(
            mounted &&
            sessionData.user
          ){

            setUserName(
              sessionData.user.name ||
              sessionData.user.fullName ||
              sessionData.user.email ||
              "User"
            );

            if(sessionData.user.team){
              setHasTeam(true);
            }
            else{
              setHasTeam(false);
            }
            return;

          }

        }



        const supabase =
          createSupabaseBrowserClient();



        if(!supabase){
          return;
        }



        const {
          data:{
            user
          }
        } =
        await supabase.auth.getUser();



        if(
          mounted &&
          user
        ){

          setUserName(
            user.user_metadata?.name ||
            user.email ||
            "User"
          );

        }




        const {
          data:listener
        } =
        supabase.auth.onAuthStateChange(
          (_event,session)=>{


            if(!mounted){
              return;
            }



            if(session?.user){

              setUserName(
                session.user.user_metadata?.name ||
                session.user.email ||
                "User"
              );

            }
            else{

              setUserName("");

            }


          }
        );



        return ()=>{

          listener.subscription.unsubscribe();

        };



      }
      catch(err){

        console.error(
          "Session check error",
          err
        );

      }

    };



    checkSession();



    return()=>{

      mounted=false;

    };


  },[pathname]);


  const logout = async()=>{

    try{

      await fetch(
        "/api/auth/logout",
        {
          method:"POST",
        }
      );

    }
    catch(err){

      console.error(
        "Logout error",
        err
      );

    }
    finally{

      setUserName("");

      setMenuOpen(false);

      window.location.href="/";

    }

  };






return (

<header
className={`no-print sticky top-0 z-50 transition-all duration-300 ${
scrolled
?
"border-b border-purple-200/70 bg-white/85 shadow-sm backdrop-blur-xl dark:border-purple-900/50 dark:bg-[#0D061C]/85"
:
"border-b border-transparent bg-white/60 backdrop-blur-md dark:bg-[#0D061C]/60"
}`}
>



<div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">


<Link
href="/"
className="shrink-0"
>

<BrandLogo size="sm"/>

</Link>





<nav className="hidden items-center gap-1 xl:flex">


{
NAV_ITEMS.map((item)=>{


const active =
item.href === "/"
?
pathname === "/"
:
!item.href.includes("#") &&
pathname.startsWith(item.href);



return(

<Link
key={item.label}
href={item.href}
className={`rounded-lg px-2.5 py-1.5 text-sm font-medium transition ${
active
?
"bg-purple-100 text-[#54089E] dark:bg-purple-900/40 dark:text-fuchsia-300"
:
"text-slate-700 hover:bg-purple-50 hover:text-[#54089E] dark:text-slate-300 dark:hover:bg-white/5"
}`}
>

{item.label}

</Link>

)

})

}


</nav>





<div className="flex items-center gap-2">





<button

onClick={toggleTheme}

className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-200 bg-white dark:border-purple-800 dark:bg-[#160D2E]"

>

{

theme==="dark"

?

<Sun className="h-4 w-4 text-yellow-400"/>

:

<Moon className="h-4 w-4"/>

}

</button>







{
userName ?


<div className="relative hidden sm:block">


<button

onClick={()=>setMenuOpen(!menuOpen)}

className="flex items-center gap-1 rounded-xl border border-purple-200 px-3 py-2 text-xs font-bold dark:border-purple-800 dark:text-white"

>

{teamName || userName}

<ChevronDown className="h-3 w-3"/>

</button>




{
menuOpen &&


<div className="absolute right-0 mt-2 w-32 rounded-xl border bg-white p-2 shadow-lg dark:border-purple-800 dark:bg-[#140B29]">


<button

onClick={logout}

className="w-full rounded-lg px-3 py-2 text-left text-sm font-semibold hover:bg-purple-50 dark:text-white dark:hover:bg-white/10"

>

Logout

</button>


</div>


}



</div>


:

<Link

href="/login"

className="hidden items-center gap-1.5 rounded-xl border border-purple-200 px-3 py-2 text-xs font-semibold sm:inline-flex"

>

<LogIn className="h-4 w-4"/>

Portal Login

</Link>


}






{
!userName ? (

<Link
href="/register"
className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#54089E] to-[#D926A9] px-3.5 py-2 text-xs font-semibold text-white shadow-md sm:inline-flex"
>
<UserPlus className="h-4 w-4"/>
Register
</Link>

) : hasTeam ? (

<Link
href="/dashboard"
className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#54089E] to-[#D926A9] px-3.5 py-2 text-xs font-semibold text-white shadow-md sm:inline-flex"
>
Dashboard
</Link>

) : (

<Link
href="/register"
className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#54089E] to-[#D926A9] px-3.5 py-2 text-xs font-semibold text-white shadow-md sm:inline-flex"
>
<UserPlus className="h-4 w-4"/>
Register
</Link>

)
}






<button

onClick={()=>setMobileOpen(!mobileOpen)}

className="flex h-9 w-9 items-center justify-center rounded-xl border xl:hidden"

>

{
mobileOpen
?
<X className="h-5 w-5"/>
:
<Menu className="h-5 w-5"/>
}

</button>



</div>


</div>






<motion.div

style={{
scaleX
}}

className="h-[3px] origin-left bg-gradient-to-r from-[#D926A9] via-[#7E12C4] to-[#54089E]"

/>






<AnimatePresence>


{
mobileOpen &&


<motion.div

initial={{
opacity:0,
height:0
}}

animate={{
opacity:1,
height:"auto"
}}

exit={{
opacity:0,
height:0
}}

className="overflow-hidden border-t bg-white px-4 pb-5 pt-3 xl:hidden dark:bg-[#0D061C]"

>


<div className="grid grid-cols-2 gap-2">


{
NAV_ITEMS.map(item=>(

<Link

key={item.label}

href={item.href}

onClick={()=>setMobileOpen(false)}

className="rounded-xl border px-3 py-2 text-sm"

>

{item.label}

</Link>

))

}


</div>




<div className="mt-3 flex gap-2">

{
!userName ? (

<Link
href="/register"
className="flex-1 rounded-xl bg-gradient-to-r from-[#54089E] to-[#D926A9] px-4 py-2 text-center text-sm font-bold text-white"
>
Register
</Link>

) : hasTeam ? (

<Link
href="/dashboard"
className="flex-1 rounded-xl bg-gradient-to-r from-[#54089E] to-[#D926A9] px-4 py-2 text-center text-sm font-bold text-white"
>
Dashboard
</Link>

) : (

<Link
href="/register"
className="flex-1 rounded-xl bg-gradient-to-r from-[#54089E] to-[#D926A9] px-4 py-2 text-center text-sm font-bold text-white"
>
Create Team
</Link>

)
}


{
userName ?

<button

onClick={logout}

className="flex-1 rounded-xl border px-4 py-2 text-sm font-bold"

>

Logout

</button>


:

<Link

href="/login"

className="flex-1 rounded-xl border px-4 py-2 text-center text-sm font-bold"

>

Login

</Link>

}



</div>



</motion.div>


}

</AnimatePresence>



</header>


);


}