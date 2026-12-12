import Link from 'next/link';
import { Boxes, LayoutDashboard, Leaf, Sparkles } from 'lucide-react';

export default function Shell({children}) {
 return <div className="app"><aside className="sidebar"><Link href="/" className="brand"><span className="brand-mark"><Leaf size={23}/></span><span><strong>annapurna</strong><small>TIFFINS</small></span></Link><div className="nav-label">WORKSPACE</div><Link href="/" className="nav-active"><LayoutDashboard size={18}/> Overview</Link><div className="sidebar-bottom"><div className="side-illustration"><Boxes size={28}/><Sparkles size={16}/></div><strong>Made with care.</strong><p>Good food, happy people, and a little less admin.</p><span>YOUR DAILY DASHBOARD</span></div></aside><div className="main-wrap"><header className="topbar"><span>YOUR WORKSPACE <span className="slash">/</span> <b>Overview</b></span><div className="top-right"><span className="demo-pill"><span/> Local workspace</span><div className="profile">A</div><span className="profile-name">Annapurna team</span></div></header>{children}</div></div>
}
