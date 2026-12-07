import SmartLink from '@/components/SmartLink'
import { useRouter } from 'next/router'

export default function BlogPostListEmpty() {
  const router = useRouter()
  const home = router.pathname === '/'
  return (
    <section className='rounded-2xl border border-[var(--heo-color-border)] dark:border-[var(--heo-color-border-dark)] bg-[var(--heo-color-card)] dark:bg-[var(--heo-color-card-dark)] p-8 md:p-12 text-center'>
      <p className='text-xs tracking-widest text-emerald-700 dark:text-emerald-300 mb-3'>EARTHRAN · JOURNAL</p>
      <h2 className='text-2xl font-semibold dark:text-white'>{home ? '新的旅程，即将开始' : '暂无相关文章'}</h2>
      <p className='mt-3 text-gray-600 dark:text-gray-300'>{home ? '这里将记录技术、人工智能、创业与生活中的探索。' : '欢迎浏览其他栏目，发现更多内容。'}</p>
      <SmartLink href={home ? '/about' : '/'} className='inline-block mt-6 rounded-full bg-[#047857] px-5 py-2 text-white'>{home ? '认识 JunKe' : '返回首页'} →</SmartLink>
    </section>
  )
}
