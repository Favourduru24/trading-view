import Header from "@/components/Header"
import React from 'react'

 const layout = ({children}: {children : React.ReactNode}) => {
   return (
     <main className="min-h-screen text-gray-400">
        <Header/>
        <html>
       <body>
     <div className="container py-10">
         {children}      
        </div>
        </body>
        </html>
     </main>
   )
 }
 
 export default layout