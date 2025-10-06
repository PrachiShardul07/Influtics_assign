import { FaTwitter, FaGithub } from 'react-icons/fa'


export default function Footer() {
return (
<footer className="bg-slate-900 text-white py-10">
<div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
<div>
<div className="text-xl font-bold">Influtics</div>
<p className="mt-2 max-w-xs opacity-80">Analytics & insights for modern teams.</p>
</div>
<div className="opacity-90">
<div className="font-semibold">Product</div>
<ul className="mt-2 space-y-2">
<li>Features</li>
<li>Pricing</li>
<li>Docs</li>
</ul>
</div>
<div>
<div className="font-semibold">Follow</div>
<div className="flex gap-3 mt-3">
<a><FaTwitter /></a>
<a><FaGithub /></a>
</div>
</div>
</div>
<div className="text-center mt-8 opacity-60">© {new Date().getFullYear()} Influtics clone. All rights reserved.</div>
</footer>
)
}