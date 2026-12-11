import { useEffect } from 'react'
export default function AdSlot({slot='YOUR_AD_SLOT_ID', label='Advertisement'}) {
 const client=import.meta.env.VITE_ADSENSE_CLIENT
 const ready=Boolean(client && client.startsWith('ca-pub-') && slot!=='YOUR_AD_SLOT_ID')
 useEffect(()=>{
  if(!ready) return
  const src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+client
  if(!document.querySelector(`script[src="${src}"]`)){
   const script=document.createElement('script');script.async=true;script.crossOrigin='anonymous';script.src=src;document.head.appendChild(script)
  }
  try { (window.adsbygoogle=window.adsbygoogle||[]).push({}) } catch(e) { console.warn('AdSense slot could not be initialized',e) }
 },[ready,client,slot])
 if (!ready) return <div className="ad-placeholder"><span>{label}</span><small>Ad space</small></div>
 return <div className="ad-container"><ins className="adsbygoogle" style={{display:'block'}} data-ad-client={client} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true"/></div>
}
