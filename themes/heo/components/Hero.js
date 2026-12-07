import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import CONFIG from '../config'

export default function Hero() {
  const categories = [1, 2, 3].map(n => siteConfig('HEO_HERO_CATEGORY_' + n, {}, CONFIG))
  return (
    <section className='max-w-[86rem] mx-auto px-5 mb-6'>
      <div className='relative overflow-hidden rounded-2xl min-h-[280px] md:min-h-[360px] flex items-center bg-[#064e3b] text-white'>
        <svg aria-hidden='true' viewBox='0 0 1200 420' preserveAspectRatio='xMidYMid slice' className='absolute inset-0 w-full h-full'>
          <defs><linearGradient id='earthsky' x2='0' y2='1'><stop stopColor='#173e38'/><stop offset='1' stopColor='#9ab8a2'/></linearGradient></defs>
          <rect width='1200' height='420' fill='url(#earthsky)'/>
          <circle cx='960' cy='95' r='49' fill='#e5e7c7' opacity='.8'/>
          <path d='M0 330L220 180 360 270 620 85 820 250 990 145 1200 290V420H0Z' fill='#789b89'/>
          <path d='M0 350L260 260 430 320 700 180 890 290 1080 210 1200 310V420H0Z' fill='#416f60'/>
          <path d='M0 310L220 345 470 280 680 370 930 295 1200 350V420H0Z' fill='#174c40'/>
        </svg>
        <div className='absolute inset-0 bg-gradient-to-r from-[#102e27] via-[#102e27]/60 to-transparent'/>
        <div className='relative p-8 md:p-14'>
          <p className='text-xs tracking-[0.3em] text-emerald-100 mb-5'>EARTHRAN · EXPLORE</p>
          <h1 className='text-4xl md:text-6xl font-bold leading-tight'>探索未知<br/>记录所见</h1>
          <p className='mt-5 text-emerald-100'>Explore · Create · Connect</p>
          <SmartLink href='/about' className='inline-block mt-7 px-5 py-2 rounded-full border border-white/50 text-white'>认识 JunKe →</SmartLink>
        </div>
      </div>
      <div className='grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4'>
        {categories.map((c,i) => <SmartLink key={i} href={c?.url || '/category'} className='rounded-xl p-5 text-white font-semibold' style={{background:['#047857','#356b57','#526e5e'][i]}}>{c?.title} <span className='float-right'>→</span></SmartLink>)}
      </div>
    </section>
  )
}
