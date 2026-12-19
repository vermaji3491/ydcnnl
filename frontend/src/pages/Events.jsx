import { useMemo, useState } from "react";
import { ArrowRight, CalendarDays, Camera, ChevronLeft, ChevronRight, Clock3, GraduationCap, MapPin, MessageCircle, Search, Sparkles, Trophy, Users, X } from "lucide-react";
import { Link } from "react-router-dom";

// DEMO CONTENT: replace names, dates, quotes, numbers and photos with verified college records.
const guestVisits = [
  {
    id: "ias-demo",
    category: "Special Guest Visit",
    guestName: "Mr. Rajesh Kumar, IAS",
    designation: "Indian Administrative Service",
    organisation: "District Administration",
    date: "15 April 2025",
    location: "Yaduvanshi Degree College, Main Auditorium",
    duration: "2 Hours",
    attendees: "250+ Students",
    title: "Inspiring Minds, Shaping Futures",
    shortIntro: "A special interaction on public service, leadership, discipline, careers and social responsibility.",
    aboutGuest: "DEMO guest profile for the page design. Replace this with the verified biography and designation of the actual guest.",
    guestMessage: "Young people can create meaningful change when knowledge is combined with discipline, integrity and a willingness to serve society.",
    whatHappened: "The college organised an interactive session where students listened to the guest's journey, asked questions and discussed education, careers, leadership and social responsibility.",
    collegeHosted: "The college team welcomed the guest, conducted a formal introduction, facilitated student interaction and Q&A, and presented a token of gratitude.",
    highlights: ["Welcome and formal introduction", "Guest address and career journey", "Student interaction and Q&A", "Leadership and public-service discussion", "Motivational guidance", "Felicitation and token of gratitude"],
    outcomes: ["Students received practical career guidance.", "Students interacted directly with an experienced public servant.", "The session encouraged disciplined and socially responsible thinking.", "Students were encouraged to connect education with real-world impact."],
    images: [
      "/images/guest-visits/ias-visit/hero.avif",
      "/images/guest-visits/ias-visit/photo-01.avif",
      "/images/guest-visits/ias-visit/photo-02.avif",
      "/images/guest-visits/ias-visit/photo-03.avif",
      "/images/guest-visits/ias-visit/photo-04.avif",
      "/images/guest-visits/ias-visit/photo-05.avif",
      "/images/guest-visits/ias-visit/photo-06.avif",
      "/images/guest-visits/ias-visit/photo-07.avif"
    ]
  },
  {
    id: "academic-demo",
    category: "Academic Interaction",
    guestName: "Guest Speaker — Demo",
    designation: "Industry / Academic Expert",
    organisation: "Guest Organisation",
    date: "10 February 2025",
    location: "Seminar Hall",
    duration: "90 Minutes",
    attendees: "180+ Students",
    title: "From Classroom to Career",
    shortIntro: "An interactive programme connecting classroom learning with practical skills and professional expectations.",
    aboutGuest: "Replace this demo profile with the verified introduction of the visiting academician or industry expert.",
    guestMessage: "Learning becomes powerful when students understand how their knowledge is used beyond the classroom.",
    whatHappened: "Students participated in an interactive session, discussed career opportunities and asked questions about skills, internships and professional development.",
    collegeHosted: "The college arranged the seminar, student interaction, welcome ceremony and formal vote of thanks.",
    highlights: ["Guest introduction", "Expert talk", "Interactive student session", "Career discussion", "Open Q&A", "Formal vote of thanks"],
    outcomes: ["Better awareness of career pathways.", "Practical understanding of professional expectations.", "Student questions answered through direct interaction."],
    images: [
      "/images/guest-visits/academic-demo/hero.avif",
      "/images/guest-visits/academic-demo/photo-01.avif",
      "/images/guest-visits/academic-demo/photo-02.avif",
      "/images/guest-visits/academic-demo/photo-03.avif",
      "/images/guest-visits/academic-demo/photo-04.avif",
      "/images/guest-visits/academic-demo/photo-05.avif"
    ]
  }
];

export default function Events() {
  const [selected, setSelected] = useState(guestVisits[0]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [photo, setPhoto] = useState(0);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const filtered = useMemo(() => guestVisits.filter(v => {
    const q = search.trim().toLowerCase();
    const okFilter = filter === "All" || v.category === filter;
    const okSearch = !q || [v.guestName, v.title, v.date, v.location, v.designation].join(" ").toLowerCase().includes(q);
    return okFilter && okSearch;
  }), [filter, search]);

  const openVisit = v => { setSelected(v); setPhoto(0); setGalleryOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const openGallery = (v, index = 0) => { setSelected(v); setPhoto(index); setGalleryOpen(true); };
  const prev = () => setPhoto(p => p === 0 ? selected.images.length - 1 : p - 1);
  const next = () => setPhoto(p => p === selected.images.length - 1 ? 0 : p + 1);

  return (
    <main className="guest-page">
      <style>{`
        .guest-page{--navy:#062452;--blue:#0b3a7a;--orange:#ff7600;--gold:#ff9f1c;--cream:#fffaf3;--soft:#f4f8fc;--text:#25364d;--muted:#69798e;--line:#e3eaf1;background:#fff;color:var(--text);font-family:"DM Sans",Arial,sans-serif}.guest-page *{box-sizing:border-box}.g-container{width:min(1180px,calc(100% - 40px));margin:auto}
        .g-hero{min-height:570px;position:relative;overflow:hidden;display:flex;align-items:center;background:linear-gradient(90deg,rgba(2,22,52,.97),rgba(4,35,77,.82) 48%,rgba(4,35,77,.18)),url('/images/collegebg.avif') center/cover}.g-hero:after{content:"";position:absolute;left:-5%;right:-5%;bottom:-115px;height:190px;background:#fff;border-radius:50% 50% 0 0/70% 70% 0 0}.g-hero-inner{position:relative;z-index:2;width:min(1180px,calc(100% - 40px));margin:auto;padding:80px 0 130px}.g-eyebrow,.g-label{display:flex;align-items:center;gap:9px;font-size:11px;font-weight:900;letter-spacing:.14em;text-transform:uppercase}.g-eyebrow{color:#fff}.g-eyebrow:before,.g-label:before{content:"";width:34px;height:3px;background:var(--orange);border-radius:20px}.g-hero h1{max-width:760px;margin:18px 0;color:#fff;font:700 clamp(44px,6vw,74px)/.98 Georgia,serif;letter-spacing:-.03em}.g-hero h1 span{color:var(--gold)}.g-copy{max-width:650px;color:#dce5ef;font-size:18px;line-height:1.75}.g-meta{display:flex;flex-wrap:wrap;gap:14px;margin-top:28px}.g-meta-card{display:flex;gap:11px;align-items:center;min-width:210px;padding:13px 16px;border:1px solid #ffffff26;border-radius:14px;background:#ffffff0e;color:#fff;backdrop-filter:blur(8px)}.g-meta-card svg{color:var(--gold)}.g-meta-card strong,.g-meta-card small{display:block}.g-meta-card strong{font-size:12px}.g-meta-card small{color:#ffffffb8;margin-top:3px}
        .g-feature-wrap{position:relative;z-index:4;margin-top:-42px}.g-feature{display:grid;grid-template-columns:1.15fr .85fr;gap:22px}.g-card{border:1px solid var(--line);border-radius:24px;background:#fff;box-shadow:0 18px 55px #102a4312}.g-guest{padding:27px;display:grid;grid-template-columns:185px 1fr;gap:25px}.g-guest-photo{min-height:235px;overflow:hidden;border-radius:17px;background:#e8eef5}.g-guest-photo img{width:100%;height:100%;min-height:235px;object-fit:cover;display:block}.g-label{color:var(--orange)}.g-title{margin:8px 0;color:var(--navy);font:700 clamp(31px,4vw,43px)/1.08 Georgia,serif}.g-designation{color:var(--blue);font-weight:800;margin:0 0 12px}.g-muted{color:var(--muted);line-height:1.75}.g-quote{margin-top:18px;padding:17px 19px;border-radius:15px;background:#f1f6fb;color:var(--navy);font-style:italic;line-height:1.65}.g-highlights{padding:28px;background:linear-gradient(145deg,#f4f9fd,#edf4fb)}.g-highlights h3,.g-story h3{margin:0 0 18px;color:var(--navy);font:700 26px Georgia,serif}.g-list{display:grid;gap:12px}.g-list-item{display:flex;gap:11px;line-height:1.55;font-size:14px}.g-list-item svg{width:20px;height:20px;padding:4px;flex:0 0 auto;border-radius:50%;background:#fff;color:var(--orange);box-shadow:0 4px 13px #06245212}
        .g-section{padding:82px 0}.g-soft{background:var(--soft)}.g-section-head{display:flex;justify-content:space-between;align-items:end;gap:25px;margin-bottom:32px}.g-section-head p{max-width:620px;margin:0;color:var(--muted);line-height:1.75}.g-story{display:grid;grid-template-columns:1fr 1fr;gap:22px}.g-story-card{padding:30px;border:1px solid var(--line);border-radius:21px;background:#fff}.g-story-card.orange{background:#fff7ee;border-color:#ffe0c4}.g-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:22px}.g-stat{padding:17px;border:1px solid var(--line);border-radius:15px;background:#fff}.g-stat svg{color:var(--orange);margin-bottom:8px}.g-stat strong,.g-stat span{display:block}.g-stat strong{color:var(--navy);font-size:17px}.g-stat span{font-size:11px;color:var(--muted)}
        .g-tools{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:28px}.g-search{position:relative;flex:1 1 280px}.g-search svg{position:absolute;left:15px;top:50%;transform:translateY(-50%);color:#8492a5}.g-search input{width:100%;height:50px;padding:0 15px 0 44px;border:1px solid var(--line);border-radius:12px;outline:none;font:inherit}.g-filter{display:flex;gap:7px;flex-wrap:wrap}.g-filter button{height:50px;padding:0 14px;border:1px solid var(--line);border-radius:12px;background:#fff;color:var(--text);cursor:pointer;font:inherit}.g-filter button.active,.g-filter button:hover{background:var(--navy);color:#fff;border-color:var(--navy)}.g-events{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.g-event{overflow:hidden;border:1px solid var(--line);border-radius:21px;background:#fff;box-shadow:0 13px 35px #102a430d;transition:.25s}.g-event:hover{transform:translateY(-5px);box-shadow:0 20px 45px #102a4318}.g-event-img{height:215px;position:relative;overflow:hidden;background:#e8eef5}.g-event-img img{width:100%;height:100%;object-fit:cover;display:block;transition:.4s}.g-event:hover img{transform:scale(1.05)}.g-badge{position:absolute;left:13px;top:13px;padding:7px 10px;border-radius:999px;background:#062452ed;color:#fff;font-size:10px;font-weight:800;text-transform:uppercase}.g-gallery-pill{position:absolute;right:13px;bottom:13px;border:0;border-radius:999px;padding:8px 11px;background:#ffffffeF;color:var(--navy);font-weight:800;cursor:pointer}.g-event-body{padding:21px}.g-date{color:var(--orange);font-size:11px;font-weight:900}.g-event h3{margin:8px 0;color:var(--navy);font:700 24px/1.18 Georgia,serif}.g-event p{color:var(--muted);font-size:13px;line-height:1.65}.g-event-foot{display:flex;justify-content:space-between;align-items:center;gap:10px}.g-button,.g-primary{display:inline-flex;align-items:center;gap:7px;border:0;border-radius:10px;padding:10px 14px;background:var(--orange);color:#fff;text-decoration:none;font-weight:800;cursor:pointer}.g-button:hover,.g-primary:hover{background:#e96900}.g-small{color:var(--muted);font-size:11px}
        .g-gallery-grid{display:grid;grid-template-columns:1.35fr .65fr .65fr;grid-auto-rows:185px;gap:11px}.g-photo{position:relative;overflow:hidden;border:0;border-radius:17px;padding:0;background:#dce5ef;cursor:pointer}.g-photo:first-child{grid-row:span 2}.g-photo img{width:100%;height:100%;object-fit:cover;display:block;transition:.4s}.g-photo:hover img{transform:scale(1.06)}.g-photo span{position:absolute;left:0;right:0;bottom:0;padding:25px 14px 13px;color:#fff;text-align:left;font-size:11px;font-weight:800;background:linear-gradient(transparent,#000b)}
        .g-legacy{padding:90px 20px;text-align:center;color:#fff;background:linear-gradient(#031a3aeb,#031a3af2),url('/images/collegebg.avif') center/cover}.g-legacy h2{margin:12px 0;font:700 clamp(35px,5vw,58px)/1.05 Georgia,serif}.g-legacy h2 span{color:var(--gold)}.g-legacy p{max-width:730px;margin:0 auto 24px;color:#ffffffbf;line-height:1.75}
        .g-modal{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:20px;background:#020e1edb;backdrop-filter:blur(8px)}.g-modal-box{width:min(1080px,100%);max-height:94vh;overflow:auto;border-radius:20px;background:#fff}.g-modal-top{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:center;padding:13px 17px;border-bottom:1px solid var(--line);background:#fffffff5}.g-modal-top strong{color:var(--navy)}.g-close{width:39px;height:39px;border:0;border-radius:50%;display:grid;place-items:center;background:#eef3f8;color:var(--navy);cursor:pointer}.g-main-photo{position:relative;min-height:450px;display:grid;place-items:center;background:#071c35}.g-main-photo img{width:100%;max-height:590px;object-fit:contain;display:block}.g-arrow{position:absolute;top:50%;transform:translateY(-50%);width:45px;height:45px;border:0;border-radius:50%;display:grid;place-items:center;background:#fffffff2;color:var(--navy);cursor:pointer}.g-left{left:17px}.g-right{right:17px}.g-modal-info{padding:20px}.g-modal-info h3{margin:0 0 5px;color:var(--navy);font:700 28px Georgia,serif}.g-modal-info p{margin:0;color:var(--muted)}.g-thumbs{display:flex;gap:8px;overflow-x:auto;padding:0 20px 20px}.g-thumb{width:76px;height:57px;flex:0 0 auto;padding:0;overflow:hidden;border:2px solid transparent;border-radius:8px;cursor:pointer}.g-thumb.active{border-color:var(--orange)}.g-thumb img{width:100%;height:100%;object-fit:cover}
        @media(max-width:950px){.g-feature,.g-story{grid-template-columns:1fr}.g-events{grid-template-columns:repeat(2,1fr)}.g-gallery-grid{grid-template-columns:1fr 1fr}.g-photo:first-child{grid-row:auto}}@media(max-width:650px){.g-container,.g-hero-inner{width:calc(100% - 26px)}.g-hero{min-height:650px}.g-hero h1{font-size:45px}.g-copy{font-size:15px}.g-meta{display:grid}.g-guest{grid-template-columns:1fr}.g-guest-photo,.g-guest-photo img{min-height:300px}.g-section{padding:62px 0}.g-section-head{display:block}.g-events,.g-stats{grid-template-columns:1fr}.g-gallery-grid{grid-template-columns:1fr 1fr;grid-auto-rows:150px}.g-photo:first-child{grid-column:span 2}.g-main-photo{min-height:300px}}@media(max-width:470px){.g-gallery-grid{grid-template-columns:1fr}.g-photo:first-child{grid-column:auto}.g-photo{height:210px}.g-event-foot{flex-direction:column;align-items:flex-start}}
      `}</style>

      <section className="g-hero">
        <div className="g-hero-inner">
          <div className="g-eyebrow">Events & Special Programmes</div>
          <h1>Inspiring Minds,<br /><span>Shaping Futures.</span></h1>
          <p className="g-copy">A dedicated space to preserve the moments when distinguished guests, academicians, administrators and industry leaders visit Yaduvanshi Degree College and interact with students.</p>
          <div className="g-meta">
            <div className="g-meta-card"><CalendarDays size={22}/><div><strong>Featured Visit</strong><small>{guestVisits[0].date}</small></div></div>
            <div className="g-meta-card"><MapPin size={22}/><div><strong>Venue</strong><small>{guestVisits[0].location}</small></div></div>
          </div>
        </div>
      </section>

      <section className="g-feature-wrap"><div className="g-container"><div className="g-feature">
        <article className="g-card g-guest"><div className="g-guest-photo"><img src={selected.images[0]} alt={selected.guestName}/></div><div><div className="g-label">About the Guest</div><h2 className="g-title">{selected.guestName}</h2><p className="g-designation">{selected.designation}</p><p className="g-muted">{selected.aboutGuest}</p><div className="g-quote"><MessageCircle size={20}/><br/>“{selected.guestMessage}”</div></div></article>
        <aside className="g-card g-highlights"><h3>Key Highlights of the Session</h3><div className="g-list">{selected.highlights.map((item,i)=><div className="g-list-item" key={item}>{i%2?<GraduationCap/>:<Sparkles/>}<span>{item}</span></div>)}</div></aside>
      </div></div></section>

      <section className="g-section g-soft"><div className="g-container"><div className="g-section-head"><div><div className="g-label">The Story Behind the Visit</div><h2 className="g-title">What Happened at the College?</h2></div><p>Don't show only photographs. Tell the complete story — who visited, why they came, what students experienced and what the college did to make the programme meaningful.</p></div><div className="g-story">
        <article className="g-story-card"><h3>The Programme</h3><p className="g-muted">{selected.whatHappened}</p><div className="g-stats"><div className="g-stat"><Users size={20}/><strong>{selected.attendees}</strong><span>Students attended</span></div><div className="g-stat"><Clock3 size={20}/><strong>{selected.duration}</strong><span>Duration</span></div><div className="g-stat"><Trophy size={20}/><strong>Felicitation</strong><span>Welcome & gratitude</span></div></div></article>
        <article className="g-story-card orange"><h3>What the College Did</h3><p className="g-muted">{selected.collegeHosted}</p><div className="g-quote">The aim is not simply to host a guest. The aim is to create an experience students remember and learn from.</div></article>
      </div></div></section>

      <section className="g-section"><div className="g-container"><div className="g-section-head"><div><div className="g-label">Student Impact</div><h2 className="g-title">What Students Took Away</h2></div></div><div className="g-story"><article className="g-story-card"><h3>Key Learnings</h3><div className="g-list">{selected.outcomes.map(x=><div className="g-list-item" key={x}><Trophy/><span>{x}</span></div>)}</div></article><article className="g-story-card"><h3>Guest's Message</h3><div className="g-quote"><MessageCircle size={24}/><br/>“{selected.guestMessage}”</div><p className="g-muted" style={{marginTop:18}}>Use this area for a verified statement from the guest. Keep official quotations exact.</p></article></div></div></section>

      <section className="g-section g-soft"><div className="g-container"><div className="g-section-head"><div><div className="g-label">College Event Archive</div><h2 className="g-title">Events & Special Programmes</h2></div><p>Each visit can become its own visual story with photographs, guest introduction, programme highlights, student interaction and outcomes.</p></div><div className="g-tools"><div className="g-search"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search guest, programme or year..."/></div><div className="g-filter">{["All","Special Guest Visit","Academic Interaction"].map(x=><button type="button" key={x} className={filter===x?"active":""} onClick={()=>setFilter(x)}>{x}</button>)}</div></div><div className="g-events">{filtered.map(v=><article className="g-event" key={v.id}><div className="g-event-img"><img src={v.images[0]} alt={v.title}/><span className="g-badge">{v.category}</span><button type="button" className="g-gallery-pill" onClick={()=>openGallery(v,0)}><Camera size={14}/> {v.images.length} Photos</button></div><div className="g-event-body"><div className="g-date">{v.date}</div><h3>{v.title}</h3><p>{v.shortIntro}</p><div className="g-event-foot"><span className="g-small">{v.guestName}</span><button type="button" className="g-button" onClick={()=>openVisit(v)}>View Visit <ArrowRight size={15}/></button></div></div></article>)}</div></div></section>

      <section className="g-section"><div className="g-container"><div className="g-section-head"><div><div className="g-label">Photo Gallery</div><h2 className="g-title">Glimpses of the Visit</h2></div><p>Upload real photographs from the event and let visitors explore the welcome, address, student interaction, felicitation and group moments.</p></div><div className="g-gallery-grid">{selected.images.slice(0,7).map((img,i)=><button type="button" className="g-photo" key={img} onClick={()=>openGallery(selected,i)}><img src={img} alt={`Visit moment ${i+1}`}/><span>{i===0?"Featured moment":`Visit photograph ${i+1}`}</span></button>)}</div></div></section>

      <section className="g-legacy"><GraduationCap size={34}/><h2>Great visits don't just create memories,<br/><span>they create direction.</span></h2><p>Yaduvanshi Degree College — creating opportunities for students to learn directly from people making an impact in society, academia, administration and industry.</p><Link to="/courses" className="g-primary">Explore Our Programs <ArrowRight size={16}/></Link></section>

      {galleryOpen && selected && <div className="g-modal" onMouseDown={e=>{if(e.target===e.currentTarget)setGalleryOpen(false)}}><div className="g-modal-box"><div className="g-modal-top"><strong>{selected.guestName}</strong><button className="g-close" type="button" onClick={()=>setGalleryOpen(false)}><X size={20}/></button></div><div className="g-main-photo"><img src={selected.images[photo]} alt="Guest visit"/><button className="g-arrow g-left" type="button" onClick={prev}><ChevronLeft/></button><button className="g-arrow g-right" type="button" onClick={next}><ChevronRight/></button></div><div className="g-modal-info"><h3>{selected.title}</h3><p>{selected.date} · {selected.location}</p></div><div className="g-thumbs">{selected.images.map((img,i)=><button type="button" key={img} className={`g-thumb ${i===photo?"active":""}`} onClick={()=>openGallery(selected,i)}><img src={img} alt={`Thumbnail ${i+1}`}/></button>)}</div></div></div>}
    </main>
  );
}
