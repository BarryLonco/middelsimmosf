
import Link from 'next/link'
import PriceSparkline from './PriceSparkline'
export default function ListingCard({item}:{item:any}){
  return(<div className="card p-4 flex flex-col gap-3">
    <div className="flex items-center justify-between">
      <div className="text-lg font-semibold">{item.title}</div>
      <div className="flex items-center gap-2">
        {item.status==='new'&&<span className="badge-new">Neu</span>}
        {item.priceHistory&&item.priceHistory.length>1&&<span className="badge-drop">Preis geändert</span>}
        <span className="text-xs text-slate-500">{item.source}</span>
      </div>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
      <div><div className="label">Preis</div><div className="font-semibold">{item.price.toLocaleString('de-DE')} €</div></div>
      <div><div className="label">€/m²</div><div className="font-semibold">{item.pricePerSqm?.toLocaleString('de-DE')??'–'}</div></div>
      <div><div className="label">Fläche</div><div className="font-semibold">{item.size??'–'} m²</div></div>
      <div><div className="label">Ort</div><div className="font-semibold">{item.city}</div></div>
    </div>
    <PriceSparkline data={item.priceHistory}/>
    <div className="flex items-center justify-between text-xs text-slate-500">
      <div>Online seit: {new Date(item.postedAt).toLocaleDateString()}</div>
      <Link href={item.url} target="_blank" className="btn">Zur Anzeige</Link>
    </div>
  </div>)
}
