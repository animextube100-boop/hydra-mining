import React, { useMemo, useState } from 'react';
import {
  Activity, ArrowDownToLine, ArrowUpRight, Bell, Check, ChevronRight,
  CircleHelp, Clipboard, Clock3, Coins, Copy, Cpu, Gift, Home, Layers3,
  ListChecks, Menu, Pickaxe, Plus, Rocket, ShieldCheck, Sparkles, Trophy,
  Users, Wallet, X, Zap
} from 'lucide-react';

const rigs = [
  { id:'nebula', name:'Nebula', price:2, rate:3, tier:'STARTER', color:'mint', mark:'N' },
  { id:'vortex', name:'Vortex', price:5, rate:7.5, tier:'ADVANCED', color:'cyan', mark:'V' },
  { id:'titan', name:'Titan', price:10, rate:13, tier:'PRO', color:'lime', mark:'T' },
  { id:'pulsar', name:'Pulsar', price:20, rate:25, tier:'ELITE', color:'green', mark:'P' },
  { id:'obsidian', name:'Obsidian', price:30, rate:50, tier:'ULTIMATE', color:'gold', mark:'O' },
];

const nav = [
  { id:'home', label:'Home', icon:Home },
  { id:'rigs', label:'Rigs', icon:Cpu },
  { id:'contest', label:'Contest', icon:Trophy },
  { id:'more', label:'More', icon:Menu },
];

function fmt(n, digits=2) {
  return Number(n).toLocaleString('en-US', { maximumFractionDigits:digits });
}

function RigGlyph({ rig, small=false }) {
  return <div className={`rig-glyph ${rig.color} ${small?'small':''}`}><span>{rig.mark}</span><i/><b/></div>;
}

function App() {
  const [page, setPage] = useState('home');
  const [subPage, setSubPage] = useState('');
  const [counts, setCounts] = useState({ nebula:1, vortex:0, titan:0, pulsar:0, obsidian:0 });
  const [claimed, setClaimed] = useState(0);
  const [notice, setNotice] = useState('');
  const [modal, setModal] = useState(null);
  const [postUrl, setPostUrl] = useState('');
  const [taskDone, setTaskDone] = useState([]);
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const totalRate = useMemo(() => rigs.reduce((sum, r) => sum + r.rate * counts[r.id], 0), [counts]);
  const totalRigs = Object.values(counts).reduce((a,b)=>a+b,0);
  const sampleAccrued = totalRate > 0 ? totalRate / 24 : 0;
  const [demoClaim, setDemoClaim] = useState(0);

  const showNotice = (msg) => { setNotice(msg); window.setTimeout(()=>setNotice(''), 3200); };
  const openPage = (id) => { setPage(id); setSubPage(''); setMenuOpen(false); };
  const copyReferral = async () => {
    const link = 'https://t.me/YOUR_HYDRA_BOT?start=demo_ref';
    try { await navigator.clipboard.writeText(link); setCopied(true); showNotice('Demo referral link copied'); }
    catch { showNotice('Connect referral link after backend setup'); }
    window.setTimeout(()=>setCopied(false), 1800);
  };
  const claimDemo = () => {
    if (!totalRate) return showNotice('Purchase a rig to start mining');
    setDemoClaim(v=>v+sampleAccrued);
    showNotice('Preview only: live claiming will be enabled after backend integration');
  };
  const buyRig = (rig) => setModal({type:'buy', rig});
  const submitContest = (e) => {
    e.preventDefault();
    if (!postUrl.trim()) return showNotice('Enter your public post URL');
    showNotice('Preview only: contest submissions will be sent to admin after backend integration');
    setPostUrl('');
  };
  const navMore = (id) => { setSubPage(id); setPage('more'); setMenuOpen(false); };

  return (
    <div className="app-shell">
      <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
      <header className="topbar">
        <button className="brand" onClick={()=>openPage('home')} aria-label="HYDRA home">
          <span className="brand-mark"><Zap size={19} fill="currentColor"/></span>
          <span><b>HYDRA</b><small>MINING PROTOCOL</small></span>
        </button>
        <div className="top-actions">
          <span className="network-pill"><i/> TON NETWORK</span>
          <button className="icon-btn" onClick={()=>showNotice('Notifications will be connected to the backend')} aria-label="Notifications"><Bell size={18}/></button>
          <button className="wallet-btn" onClick={()=>setModal({type:'wallet'})}><Wallet size={16}/> <span>Connect</span></button>
        </div>
      </header>

      <main className="main-wrap">
        <div className="welcome-row">
          <div><div className="eyebrow"><span className="live-dot"/> MINING ECOSYSTEM</div><h1>{page==='home'?'Mine. Earn. Grow.':page==='rigs'?'Mining rigs':page==='contest'?'Promotion contest':subPage==='tasks'?'Community tasks':subPage==='referrals'?'Referral program':subPage==='withdraw'?'Withdraw HYDRA':'HYDRA'}</h1><p>{page==='home'?'Your mining operation, at a glance.':page==='rigs'?'Build your operation with powerful mining rigs.':page==='contest'?'Share HYDRA and earn rewards for approved posts.':'Manage your HYDRA account.'}</p></div>
          <div className="user-chip"><div className="avatar">H</div><span><b>Miner</b><small>Demo account</small></span><ChevronRight size={15}/></div>
        </div>

        {page==='home' && <HomePage totalRate={totalRate} totalRigs={totalRigs} sampleAccrued={sampleAccrued} claimed={demoClaim} onClaim={claimDemo} onRigs={()=>openPage('rigs')} onContest={()=>openPage('contest')} />}
        {page==='rigs' && <RigsPage counts={counts} totalRate={totalRate} onBuy={buyRig} />}
        {page==='contest' && <ContestPage postUrl={postUrl} setPostUrl={setPostUrl} onSubmit={submitContest} />}
        {page==='more' && <MorePage subPage={subPage} onNavigate={navMore} onCopy={copyReferral} copied={copied} taskDone={taskDone} setTaskDone={setTaskDone} showNotice={showNotice} />}
      </main>

      <nav className="bottom-nav">
        {nav.map(item=>{const Icon=item.icon;return <button key={item.id} className={page===item.id?'active':''} onClick={()=>openPage(item.id)}><Icon size={19}/><span>{item.label}</span></button>})}
      </nav>

      {notice && <div className="toast"><Check size={16}/>{notice}</div>}
      {modal && <Modal modal={modal} onClose={()=>setModal(null)} onConfirm={(rig)=>{setCounts(c=>({...c,[rig.id]:c[rig.id]+1}));setModal(null);showNotice('Demo only: rig purchase is not real until TON payment integration');}} />}
      <div className="demo-banner"><ShieldCheck size={13}/> FRONTEND PREVIEW · PAYMENTS & BALANCES NOT CONNECTED</div>
    </div>
  );
}

function HomePage({totalRate,totalRigs,sampleAccrued,claimed,onClaim,onRigs,onContest}) {
  const [tab,setTab]=useState('overview');
  return <>
    <section className="hero-card">
      <div className="hero-top"><span className="section-tag"><Activity size={13}/> MINING OVERVIEW</span><span className="status"><i/> SYSTEM PREVIEW</span></div>
      <div className="balance-label">TOTAL HYDRA BALANCE <span className="info">i</span></div>
      <div className="balance">125.60 <span>HYDRA</span></div>
      <div className="balance-foot"><span className="positive"><ArrowUpRight size={14}/> +{fmt(sampleAccrued,4)} HYDRA/day preview</span><span>Demo balance</span></div>
      <div className="hero-divider"/>
      <div className="hero-stats">
        <div><small>MINING SPEED</small><b>{fmt(totalRate,2)} <em>HYDRA/day</em></b></div>
        <div><small>ACTIVE RIGS</small><b>{totalRigs} <em>units</em></b></div>
        <div><small>UNCLAIMED</small><b>{fmt(sampleAccrued,4)} <em>HYDRA</em></b></div>
      </div>
      <div className="claim-area"><div><small>AVAILABLE TO CLAIM</small><b>{fmt(sampleAccrued,6)} <span>HYDRA</span></b></div><button className="claim-btn" onClick={onClaim}><Zap size={16} fill="currentColor"/> CLAIM</button></div>
      <div className="progress-track"><i style={{width:'36%'}}/></div>
      <div className="progress-caption"><span>Mining accrues continuously</span><span>No expiry</span></div>
    </section>

    <div className="section-heading"><div><span className="eyebrow">YOUR OPERATION</span><h2>Mining dashboard</h2></div><button className="text-link" onClick={onRigs}>View rigs <ArrowUpRight size={15}/></button></div>
    <div className="metric-grid">
      <Metric icon={Pickaxe} label="Mining power" value={`${fmt(totalRate,2)}`} unit="HYDRA / DAY" color="green"/>
      <Metric icon={Layers3} label="Owned rigs" value={totalRigs} unit="TOTAL UNITS" color="cyan"/>
      <Metric icon={Coins} label="Claimed rewards" value={fmt(claimed,4)} unit="HYDRA · DEMO" color="gold"/>
    </div>
    <div className="section-heading compact"><div><span className="eyebrow">GET STARTED</span><h2>Explore HYDRA</h2></div></div>
    <div className="action-grid">
      <button className="action-card" onClick={onRigs}><span className="action-icon green"><Cpu/></span><b>Buy mining rigs</b><small>Increase your daily production</small><ChevronRight/></button>
      <button className="action-card" onClick={onContest}><span className="action-icon gold"><Trophy/></span><b>Promotion contest</b><small>Earn 12.5 HYDRA when approved</small><ChevronRight/></button>
    </div>
    <div className="notice-card"><Sparkles size={17}/><div><b>Mining never sleeps</b><p>Your rewards accumulate every second and remain available until you claim them.</p></div></div>
  </>;
}

function Metric({icon:Icon,label,value,unit,color}) {
  return <div className="metric-card"><span className={`metric-icon ${color}`}><Icon size={17}/></span><small>{label}</small><b>{value}</b><em>{unit}</em></div>;
}

function RigsPage({counts,totalRate,onBuy}) {
  return <>
    <section className="rig-summary"><div><small>COMBINED MINING SPEED</small><b>{fmt(totalRate,2)} <span>HYDRA/day</span></b><p>{Object.values(counts).reduce((a,b)=>a+b,0)} active rig units in demo</p></div><div className="summary-orb"><Cpu size={28}/></div></section>
    <div className="section-heading"><div><span className="eyebrow">BUILD YOUR POWER</span><h2>Available mining rigs</h2></div><span className="small-muted">5 RIG CLASSES</span></div>
    <div className="rig-list">{rigs.map(r=><div className="rig-card" key={r.id}>
      <RigGlyph rig={r}/>
      <div className="rig-info"><div className="rig-name-row"><h3>{r.name}</h3><span className={`tier ${r.color}`}>{r.tier}</span></div><div className="rig-spec"><span><small>PRICE</small><b>{r.price} TON</b></span><span><small>PRODUCTION</small><b className="green-text">{r.rate} HYDRA/day</b></span></div><div className="owned">Owned: <b>{counts[r.id]}</b></div></div>
      <button className="buy-btn" onClick={()=>onBuy(r)}><Plus size={15}/> Buy</button>
    </div>)}</div>
    <div className="notice-card"><ShieldCheck size={17}/><div><b>Secure rig activation</b><p>In production, a rig activates only after the backend verifies the exact TON payment on-chain.</p></div></div>
  </>;
}

function ContestPage({postUrl,setPostUrl,onSubmit}) {
  return <>
    <section className="contest-hero"><div className="contest-icon"><Trophy size={27}/></div><span className="section-tag">COMMUNITY PROMOTION</span><h2>Share HYDRA.<br/><span>Earn rewards.</span></h2><p>Publish a post about the HYDRA mining bot on any platform. Include your personal referral link and submit the public post URL for review.</p><div className="reward-chip"><Gift size={16}/> <b>12.5 HYDRA</b><span>per approved post</span></div></section>
    <div className="contest-rules"><div><b>01</b><span>Publish a public post about HYDRA</span></div><div><b>02</b><span>Include your personal referral link</span></div><div><b>03</b><span>Submit the post URL below</span></div><div><b>04</b><span>Admin reviews and approves your post</span></div></div>
    <section className="form-card"><div className="form-title"><div><span className="eyebrow">SUBMISSION</span><h3>Submit your post</h3></div><span className="daily-pill"><Clock3 size={13}/> 1 per day</span></div><label htmlFor="postUrl">PUBLIC POST URL</label><input id="postUrl" value={postUrl} onChange={e=>setPostUrl(e.target.value)} placeholder="https://..." type="url"/><button className="primary-btn full" onClick={onSubmit}>Submit for review <ArrowUpRight size={16}/></button><p className="fine-print">Only publicly accessible posts containing your referral link qualify. Duplicate or private posts may be rejected.</p></section>
    <div className="status-card"><Clock3 size={17}/><div><b>Submission status</b><p>Your submitted posts and admin decisions will appear here after backend integration.</p></div><span className="pending-tag">PENDING</span></div>
  </>;
}

function MorePage({subPage,onNavigate,onCopy,copied,taskDone,setTaskDone,showNotice}) {
  const tasks = [
    {id:'channel',title:'Join HYDRA announcement channel',reward:5,desc:'Follow project announcements'},
    {id:'community',title:'Join HYDRA community',reward:5,desc:'Meet other HYDRA miners'},
  ];
  if (subPage==='tasks') return <><div className="section-heading"><div><span className="eyebrow">EARN MORE</span><h2>Community tasks</h2></div></div>{tasks.map(t=><div className="task-card" key={t.id}><div className="task-icon"><ListChecks/></div><div className="task-copy"><b>{t.title}</b><small>{t.desc}</small><span>+{t.reward} HYDRA</span></div><button onClick={()=>{if(taskDone.includes(t.id))return;setTaskDone(a=>[...a,t.id]);showNotice('Preview only: task verification and reward need backend');}}>{taskDone.includes(t.id)?'Verify':'Start'} <ChevronRight size={14}/></button></div>)}<button className="back-link" onClick={()=>onNavigate('')}>← Back</button></>;
  if (subPage==='referrals') return <><section className="ref-card"><span className="eyebrow">INVITE & EARN</span><h2>Grow the HYDRA network</h2><p>Invite friends. Earn 10 HYDRA when a referred user verifies their wallet.</p><div className="ref-reward"><b>10 HYDRA</b><small>PER VERIFIED REFERRAL</small></div><button className="primary-btn full" onClick={onCopy}>{copied?<Check size={16}/>:<Copy size={16}/>} {copied?'Copied':'Copy referral link'}</button></section><div className="notice-card"><Users size={17}/><div><b>No mining commission</b><p>HYDRA referrals receive a fixed 10 HYDRA reward after wallet verification. There is no ongoing mining commission.</p></div></div><button className="back-link" onClick={()=>onNavigate('')}>← Back</button></>;
  if (subPage==='withdraw') return <><section className="form-card"><span className="eyebrow">PAYOUT REQUEST</span><h2>Withdraw HYDRA</h2><div className="withdraw-min"><small>MINIMUM WITHDRAWAL</small><b>100 HYDRA</b></div><label>AMOUNT</label><input type="number" min="100" placeholder="Enter HYDRA amount"/><p className="fine-print">Fee: 0 HYDRA. Withdrawals are manually reviewed and paid by the admin.</p><button className="primary-btn full" onClick={()=>showNotice('Withdrawal requests will be enabled after backend integration')}>Request withdrawal</button></section><button className="back-link" onClick={()=>onNavigate('')}>← Back</button></>;
  return <div className="more-menu">
    <button onClick={()=>onNavigate('referrals')}><span className="menu-icon"><Users/></span><span><b>Referrals</b><small>Invite friends · 10 HYDRA reward</small></span><ChevronRight/></button>
    <button onClick={()=>onNavigate('tasks')}><span className="menu-icon"><ListChecks/></span><span><b>Community tasks</b><small>Complete tasks and earn HYDRA</small></span><ChevronRight/></button>
    <button onClick={()=>onNavigate('withdraw')}><span className="menu-icon"><ArrowDownToLine/></span><span><b>Withdrawals</b><small>Minimum 100 HYDRA · no fee</small></span><ChevronRight/></button>
    <button onClick={()=>showNotice('Help and support will be configured')}><span className="menu-icon"><CircleHelp/></span><span><b>Help & support</b><small>Get assistance with HYDRA</small></span><ChevronRight/></button>
    <div className="contract-box"><small>HYDRA TOKEN CONTRACT</small><code>EQD4P32U10snNoIavoq6cYPTQR82ewAjO20epigrWRAup54_</code></div>
  </div>;
}

function Modal({modal,onClose,onConfirm}) {
  if (modal.type==='wallet') return <div className="modal-backdrop" onClick={onClose}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-x" onClick={onClose}><X/></button><div className="modal-symbol"><Wallet/></div><h3>Connect TON wallet</h3><p>TON Connect integration will be added after the frontend preview. No wallet is connected right now.</p><button className="primary-btn full" onClick={onClose}>Got it</button></div></div>;
  const r=modal.rig;
  return <div className="modal-backdrop" onClick={onClose}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-x" onClick={onClose}><X/></button><RigGlyph rig={r}/><span className="eyebrow">RIG PURCHASE PREVIEW</span><h3>Purchase {r.name}</h3><div className="purchase-line"><span>Price</span><b>{r.price} TON</b></div><div className="purchase-line"><span>Mining production</span><b className="green-text">{r.rate} HYDRA/day</b></div><p>This is a UI preview. No TON transaction will be created and no real rig will be activated.</p><button className="primary-btn full" onClick={()=>onConfirm(r)}>Preview purchase</button><button className="cancel-btn" onClick={onClose}>Cancel</button></div></div>;
}

export default App;