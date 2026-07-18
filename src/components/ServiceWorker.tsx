'use client'

import { useEffect } from "react";

const ServiceWorker = () => {
    useEffect(()=>{
        if("serviceWorker" in navigator){
            navigator.serviceWorker
                .register("/sw.js")
                .then((registration)=>{
                    console.log("Registered:",registration.scope);
                })
                .catch((error)=>{
                    console.log("Registration Failed",error);
                })
        }
    },[]);
  return null;
}

export default ServiceWorker
