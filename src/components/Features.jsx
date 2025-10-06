import { FaRegLightbulb, FaRegChartBar, FaLock } from 'react-icons/fa'


export default function Features() {
const list = [
{ icon: FaRegLightbulb, title: 'Smart Segments', desc: 'Create audiences with a few clicks' },
{ icon: FaRegChartBar, title: 'Dashboards', desc: 'Visualize metrics you care about' },
{ icon: FaLock, title: 'Secure', desc: 'Enterprise-grade security and GDPR-ready' },
]


return (
<section id="features" className="py-20">
<div className="container mx-auto px-6">
<h2 className="text-3xl font-bold text-center">Everything you need for analytics</h2>
<p className="text-center mt-3 opacity-80 max-w-2xl mx-auto">Built for product teams and growth teams who want reliable data without the overhead.</p>


<div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
{list.map((f, i) => (
<div key={i} className="p-6 rounded-xl border">
<div className="text-3xl mb-4"><f.icon /></div>
<div className="text-xl font-semibold">{f.title}</div>
<p className="mt-2 opacity-80">{f.desc}</p>
</div>
))}
</div>
</div>
</section>
)
}