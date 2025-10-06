import Image from 'next/image'
import { FaChartLine, FaUsers, FaBolt } from 'react-icons/fa'


export default function Hero() {
return (
<section className="hero-bg text-white">
<div className="container mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-12">
<div className="lg:w-6/12">
<h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Powerful analytics to scale your growth</h1>
<p className="mt-6 text-lg opacity-90">Real-time insights, advanced funnels and user-level reporting to help you grow — fast.</p>


<div className="mt-8 flex gap-4">
<a className="px-6 py-3 rounded-lg bg-white text-brand-700 font-semibold">Get Started</a>
<a className="px-6 py-3 rounded-lg border border-white bg-white/10">Request Demo</a>
</div>


<div className="mt-10 grid grid-cols-3 gap-6">
<div className="text-center">
<div className="text-2xl font-bold">10k+</div>
<div className="text-sm opacity-90">Active users</div>
</div>
<div className="text-center">
<div className="text-2xl font-bold">1.2M</div>
<div className="text-sm opacity-90">Events/day</div>
</div>
<div className="text-center">
<div className="text-2xl font-bold">99.9%</div>
<div className="text-sm opacity-90">Uptime</div>
</div>
</div>
</div>


<div className="lg:w-5/12">
<div className="card-shadow bg-white/10 p-6 rounded-2xl">
{/* Placeholder for the stat card or image similar to the reference site */}
<div className="mb-4 text-sm opacity-90">Overview</div>
<div className="text-2xl font-bold">Revenue +34% last 30 days</div>
<div className="mt-6 grid grid-cols-2 gap-4">
<div className="bg-white/6 p-4 rounded-lg">
<div className="text-sm opacity-90">Sessions</div>
<div className="text-lg font-semibold">234K</div>
</div>
<div className="bg-white/6 p-4 rounded-lg">
<div className="text-sm opacity-90">Conversion</div>
<div className="text-lg font-semibold">3.8%</div>
</div>
</div>
</div>
</div>
</div>
</section>
)
}