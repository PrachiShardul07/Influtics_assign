export default function Pricing() {
const plans = [
{ name: 'Starter', price: 'Free', bullets: ['Up to 10k events', 'Community support'] },
{ name: 'Growth', price: '$49/mo', bullets: ['Up to 1M events', 'Email support'] },
{ name: 'Enterprise', price: 'Custom', bullets: ['Unlimited events', 'SLA & onboarding'] },
]


return (
<section id="pricing" className="py-20 bg-slate-50">
<div className="container mx-auto px-6">
<h2 className="text-3xl font-bold text-center">Pricing</h2>
<p className="text-center mt-3 opacity-80">Simple plans that scale with your business.</p>


<div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
{plans.map((p, i) => (
<div key={i} className="p-6 rounded-xl bg-white border">
<div className="text-lg font-semibold">{p.name}</div>
<div className="text-2xl font-bold mt-3">{p.price}</div>
<ul className="mt-4 space-y-2">
{p.bullets.map((b, j) => <li key={j} className="text-sm opacity-80">{b}</li>)}
</ul>
<button className="mt-6 w-full px-4 py-2 rounded-lg bg-brand-500 text-white">Choose plan</button>
</div>
))}
</div>
</div>
</section>
)
}