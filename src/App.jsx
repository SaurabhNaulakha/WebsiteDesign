import React, { useState, useEffect } from "react";
import {
  Phone, ShieldCheck, Truck, FileText, BadgeCheck, MapPin, Mail,
  ArrowRight, ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight,
  Plus, Minus, Menu, X, Star, PackageCheck, Boxes, Sofa, Trash2,
  Warehouse, Package, ClipboardList, CheckCircle2
} from "lucide-react";

const photos = {
  hero: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1800&q=85",
  team: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1800&q=85",
  about: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=85",
  packing: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=700&q=85",
  furniture: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=700&q=85",
  delivery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=700&q=85",
  boxes: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=700&q=85",
  mover: "https://images.unsplash.com/photo-1603796846097-bee99e4a601f?auto=format&fit=crop&w=700&q=85",
  truck: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=700&q=85",
  junk: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=700&q=85",
  storage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=85",
  gallery1: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=700&q=85",
  gallery2: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=700&q=85",
  gallery3: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=700&q=85",
  gallery4: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=85",
  gallery5: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=700&q=85",
  gallery6: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=85",
  worker: "https://images.unsplash.com/photo-1603796846097-bee99e4a601f?auto=format&fit=crop&w=700&q=85"
};

const services = [
  { n:"01", title:"Piano Moving", desc:"Careful handling for pianos and other large, delicate items.", img:photos.team, icon:Truck },
  { n:"02", title:"Local Moving", desc:"Reliable home and apartment moves throughout the local area.", img:photos.furniture, icon:MapPin },
  { n:"03", title:"Luxury & White Glove Moving", desc:"Extra care and attention for valuable furniture and special items.", img:photos.delivery, icon:Package },
  { n:"04", title:"Packing & Unpacking", desc:"Professional help preparing, wrapping and unpacking your belongings.", img:photos.packing, icon:Boxes },
  { n:"05", title:"Small Moves & Furniture", desc:"Move a single piece or a few items safely between locations.", img:photos.mover, icon:Sofa },
  { n:"06", title:"Junk Removal", desc:"Clear out unwanted household items and make room again.", img:photos.junk, icon:Trash2 },
  { n:"07", title:"Storage Solution", desc:"Flexible help moving items to or from storage.", img:photos.storage, icon:Warehouse }
];

const faqs = [
  ["What areas do you serve?","We are based in Boca Raton and serve Palm Beach, Broward, and nearby communities. Contact us to discuss your moving needs."],
  ["Do you offer free estimates?","Yes. Every estimate is free. Share a few details about your move and our team will follow up to discuss your flat-rate quote."],
  ["Can you move just one item?","Absolutely. We can help with a single piece of furniture, a few boxes, or a small delivery."],
  ["Do you offer packing and unpacking?","Yes. Ask us about packing and unpacking help when you request your estimate."],
  ["How does your flat-rate pricing work?","We review the details of your job and provide an upfront quote so you know the expected price before moving day."],
  ["Can I hire you only for loading or unloading?","Yes. Ask about loading, unloading, or labor-only help for your move."],
  ["Do you move pianos?","Please contact us with the piano type, size, and pickup and delivery details so we can confirm availability."],
  ["Does submitting the form book my move?","No. Submitting the form requests a free estimate. Our team will contact you to review the details and confirm next steps."]
];

const reviews = [
  { name:"RIVKA WOLF", text:"Highly recommended! I have used Husky Haulers a few times for local moves and transporting furniture I bought that was too heavy for me to lift and fit in my car." },
  { name:"BINYAMIN BENSALMON", text:"Husky haulers was amazing from start to finish. They were consistent with the price they quoted, and handled all my furniture with care." },
  { name:"GAVI FREIDEN", text:"The team were excellent. They were always on time, worked efficiently and made the moving process much easier." },
  { name:"JESSICA M.", text:"Great communication and careful handling. The team made our move feel simple and stress-free." }
];

function Logo() {
  return <a className="brand" href="#home" aria-label="Husky Haulers home">
    <span className="brand-mark">🐾</span>
    <span className="brand-name"><small>FLORIDA</small>HUSKY<br/>HAULERS</span>
    <span className="brand-sub">MOVING AND HAULING</span>
  </a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["Home","#home"],["About","#about"],["Services","#services"],["Our Work","#work"],["Service Areas","#areas"],["Contact Us","#contact"]];
  return <header className="header">
    <div className="nav-wrap">
      <Logo />
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      <nav className={open ? "nav-links show" : "nav-links"}>
        {links.map(([label,href])=><a key={label} href={href} onClick={()=>setOpen(false)}>{label}</a>)}
      </nav>
      <a className="phone-link" href="tel:+15618781195"><span><Phone size={17} fill="currentColor"/></span>(561) 878-1195</a>
    </div>
  </header>;
}

function Hero() {
  return <section className="hero section-shell" id="home">
    <div className="hero-dots"></div>
    <div className="guarantee"><ShieldCheck size={20}/> 100% Guaranteed Flat-Rate Pricing</div>
    <h1>Trusted Boca Raton Movers-Full-Service<br className="desktop"/> Home Moving <em>Made Simple</em></h1>
    <div className="hero-copy">
      <img src={photos.mover} alt="" />
      <div><h3>Upfront flat-rate binding quotes say you know exactly<br className="desktop"/> what they will pay before moving day.</h3>
      <p>We can handle jobs as little as a single couch to packing up<br className="desktop"/> and moving your entire household.</p></div>
      <span className="dolly">📦</span>
    </div>
    <a className="btn btn-navy" href="#contact">Get Your Free Flat-Rate Quote</a>
    <div className="hero-photo">
      <img src={photos.hero} alt="Bright, comfortable home ready for moving day"/>
      <div className="review-pill"><div className="avatar-stack"><span>👩🏻</span><span>👨🏽</span><span>👩🏼</span></div><div><div className="stars">★★★★★</div><b>5.0 | On Google | 78+ Reviews</b></div></div>
    </div>
    <div className="trust-strip">
      <div><span><ShieldCheck/></span>Insured</div><i></i><div><span><FileText/></span>IM 150062</div><i></i><div><span><Truck/></span>USDOT 6241089</div>
    </div>
  </section>;
}

function About() {
  return <section className="about section-shell" id="about">
    <div className="about-photo"><img src={photos.about} alt="Movers carefully handling furniture"/></div>
    <div className="about-content"><span className="eyebrow">ABOUT US</span>
      <h2>Local help for your<br/><em>next move.</em></h2>
      <p>Based in Boca Raton, Husky Haulers Moving &amp; Hauling serves customers throughout Palm Beach, Broward, and nearby counties. Whether you’re relocating your home, arranging furniture delivery, clearing out unwanted items, or looking for packing and loading help, we offer services to match the job.</p>
      <p>Tell us what you need, where you need it, and your preferred date. We’ll review the details and help you take the next step with a free estimate.</p>
      <a className="btn btn-navy" href="#contact">Get a Free Estimate <ArrowUpRight size={17}/></a>
    </div>
    <div className="verified"><BadgeCheck/><b>Verified trained<br/> movers</b></div>
    <div className="rating-box"><strong>5.0 <span>★</span></strong><small>Happy Customer<br/>70+ Reviews</small></div>
    <div className="about-boxes"><img src={photos.boxes} alt="Moving boxes ready for delivery" loading="lazy"/></div>
  </section>;
}

function Services() {
  return <section className="services-section" id="services">
    <div className="services-grid section-shell">
      <div className="services-intro"><span className="eyebrow light">OUR SERVICES</span><h2>The help you<br/> need, all in<br/> <em>one place.</em></h2><p>Every move is different. Choose one service or tell us what you need help with, and we’ll start with a free estimate.</p><a className="btn btn-navy" href="#contact">View All Services <ArrowRight size={17}/></a></div>
      {services.map((s)=>{const Icon=s.icon;return <article className="service-card" key={s.n}>
        <div className="service-card-top"><span className="service-icon"><Icon size={24}/></span><span className="service-number">{s.n}</span></div>
        <h3>{s.title}</h3><p>{s.desc}</p><img src={s.img} alt={s.title}/>
      </article>})}
    </div>
  </section>;
}

function SmallMoves() {
  return <section className="small-moves section-shell">
    <div className="small-heading"><h2>Just a few items?<br/><em>We can help with that.</em></h2><p>From a single piece of furniture to a small delivery, tell us what needs to move and where it’s going. We can also discuss loading or unloading help.</p><a className="btn btn-navy" href="#contact">Get a Free Flat-Rate Quote</a></div>
    <div className="small-content">
      <img className="small-worker" src={photos.worker} alt="Moving professional"/>
      <div className="small-options">
        <article><h3>Small Furniture Moves</h3><p>Request help moving one item or a few pieces between locations.</p><a href="#contact">Explore furniture moving <ArrowUpRight size={15}/></a></article>
        <article><h3>Pickup, Delivery &amp; Moving Labor</h3><p>Ask about furniture delivery, loading, unloading, or both.</p><a href="#contact">Explore loading &amp; unloading <ArrowUpRight size={15}/></a></article>
      </div>
      <div className="box-art">📦<br/>📦<br/>📦</div>
    </div>
  </section>;
}

function Steps() {
  const steps = [
    {img:photos.mover,title:"Tell Us About the Job",desc:"Choose your service and share the locations, items, and preferred date."},
    {img:photos.packing,title:"Receive Your Free Estimate",desc:"Our team reviews your request and follows up to discuss the details."},
    {img:photos.team,title:"Confirm Your Service",desc:"Finalize the scope, scheduling, and arrangements with our team."}
  ];
  return <section className="steps section-shell"><span className="eyebrow">HOW IT WORKS</span><h2>Three steps to get started.</h2><p className="steps-sub">A straightforward way to share what you need &amp; plan the next<br className="desktop"/> step with Husky Haulers Moving &amp; Hauling.</p>
    <div className="step-row">{steps.map((s,i)=><React.Fragment key={s.title}><article className="step"><div className="step-image"><img src={s.img} alt="" loading="lazy"/><b>0{i+1}</b></div><h3>{s.title}</h3><p>{s.desc}</p></article>{i<2&&<div className="step-arrow">⟶</div>}</React.Fragment>)}</div>
    <a className="btn btn-navy" href="#contact">Get Started with a Free Estimate</a>
  </section>;
}

function Gallery() {
  const imgs=[photos.gallery1,photos.gallery2,photos.gallery3,photos.gallery4,photos.gallery5,photos.gallery6,photos.team,photos.boxes];
  return <section className="gallery section-shell" id="work">
    <div className="section-heading"><h2>A look at jobs we’ve completed.</h2><p>See photos from work completed by Husky Haulers Moving &amp; Hauling.</p><a className="btn btn-blue" href="#contact">See more completed Projects <ArrowUpRight size={16}/></a></div>
    <div className="gallery-grid">{imgs.map((img,i)=><img key={img+i} src={img} alt={`Completed moving project ${i+1}`} loading="lazy"/>)}</div>
  </section>;
}

function Testimonials() {
  const [index,setIndex]=useState(0);
  const visible=[reviews[index%reviews.length],reviews[(index+1)%reviews.length],reviews[(index+2)%reviews.length]];
  return <section className="testimonials section-shell">
    <div className="testimonial-head"><div><span className="eyebrow">TESTIMONIALS</span><h2>See What Our Customers Are Saying</h2><p>Explore customer feedback about Husky Haulers Moving &amp; Hauling.</p></div><div className="google-rating"><div className="avatar-stack"><span>👩🏻</span><span>👨🏽</span><span>👩🏼</span></div><div className="stars">★★★★★<small>5.0 | On Google | 78+ Reviews</small></div></div></div>
    <div className="review-cards">{visible.map((r)=><article className="review-card" key={r.name}><div className="stars">★★★★★</div><p>{r.text}</p><b>{r.name}</b></article>)}</div>
    <div className="slider-controls"><button onClick={()=>setIndex((index+reviews.length-1)%reviews.length)} aria-label="Previous review"><ChevronLeft/></button><div>{reviews.map((r,i)=><button className={index===i?"dot active":"dot"} key={r.name} onClick={()=>setIndex(i)} aria-label={`Show review ${i+1}`}/>)}</div><button onClick={()=>setIndex((index+1)%reviews.length)} aria-label="Next review"><ChevronRight/></button></div>
  </section>;
}

function Areas() {
  const places=["Boca Raton","Delray Beach","Baynton Beach","Coral Springs","Parkland"];
  return <section className="areas section-shell" id="areas"><div className="areas-bg" style={{backgroundImage:`linear-gradient(90deg,rgba(3,8,52,.95),rgba(3,8,52,.2)),url(${photos.truck})`}}><div className="areas-copy"><span className="eyebrow aqua">SERVICE AREA</span><h2>Proudly Serving Your Local<br/> Neighborhoods</h2><p>We handle local moves within Florida across<br/> these five communities:</p><div className="place-pills">{places.map(p=><span key={p}><MapPin size={17} fill="currentColor"/>{p}</span>)}</div><a className="btn btn-orange" href="#contact">Get a Free Flat-Rate Estimate</a></div></div></section>;
}

function FAQ() {
  const [active,setActive]=useState(0);
  return <section className="faq section-shell"><span className="eyebrow">FAQ</span><h2>Frequently asked <em>Questions</em></h2><p className="faq-sub">Have another question about your move? Give us a call at<br/><a href="tel:+15618781195">(561) 878-1195</a> and we’ll walk you through it.</p>
    <div className="faq-grid">{faqs.map(([q,a],i)=><article className="faq-item" key={q}><button onClick={()=>setActive(active===i?-1:i)}><span>{q}</span>{active===i?<Minus/>:<Plus/>}</button>{active===i&&<p>{a}</p>}</article>)}</div>
    <a className="btn btn-navy" href="#contact">Get a Free Flat-Rate Estimate</a>
  </section>;
}

function Contact() {
  const [sent,setSent]=useState(false);
  const [form,setForm]=useState({name:"",phone:"",email:"",service:""});
  const update=(e)=>setForm({...form,[e.target.name]:e.target.value});
  const submit=(e)=>{e.preventDefault();setSent(true);};
  return <section className="contact section-shell" id="contact"><div className="contact-info"><span className="eyebrow aqua">CONTACT HUSKY HAULERS MOVING &amp; HAULING</span><h2>Tell us what you’re moving.</h2><p>Fill out the quick form and we’ll reach out with your guaranteed flat-rate binding quote. Every estimate is 100% free.</p>
    <div className="contact-detail"><span><MapPin/></span><div><b>Address</b><br/>Husky Haulers Moving &amp; Hauling<br/>Boca Raton, FL</div></div>
    <div className="contact-detail"><span><Phone/></span><div><b>Phone</b><br/><a href="tel:+15618781195">(561) 878-1195</a></div></div>
    <div className="contact-detail"><span><Mail/></span><div><b>Email</b><br/><a href="mailto:huskyhaulersmoving@gmail.com">huskyhaulersmoving@gmail.com</a></div></div>
    <div className="contact-foot">Local &amp; regional moves&nbsp; | &nbsp;Flexible service options<br/>Based in Boca Raton</div>
    <img className="contact-worker" src={photos.worker} alt="Moving team member"/>
  </div><form className="estimate-form" onSubmit={submit}><h2>Get Your Free Estimate</h2><p>Leave your details and we’ll contact you to discuss the job.</p><div className="form-rule"/>
    {sent?<div className="success"><CheckCircle2 size={42}/><h3>Thank you!</h3><p>Your estimate request has been prepared. Our team will contact you soon.</p><button type="button" onClick={()=>setSent(false)}>Submit another request</button></div>:<>
    <div className="form-grid"><label>Full Name*<input name="name" value={form.name} onChange={update} placeholder="Alex Rivera" required/></label><label>Phone Number*<input name="phone" value={form.phone} onChange={update} placeholder="(000) 000-0000" required/></label><label>Email Address*<input type="email" name="email" value={form.email} onChange={update} placeholder="Alex@domain.com" required/></label><label>Service Needed<select name="service" value={form.service} onChange={update} required><option value="">Select a Service</option>{services.map(s=><option key={s.n}>{s.title}</option>)}<option>Other / Not sure</option></select></label></div>
    <button className="btn btn-blue submit-btn" type="submit">Request My Free Flat-Rate Quote <ArrowUpRight size={17}/></button><small className="form-note">By submitting, you’re requesting a free estimate. This does not book or confirm a move.</small></>}</form></section>;
}

function CookieBanner() {
  const [visible,setVisible]=useState(()=>{try{return !window.localStorage.getItem("husky-cookie-choice")}catch{return true}});
  const choose=(choice)=>{try{window.localStorage.setItem("husky-cookie-choice",choice)}catch{}setVisible(false)};
  if(!visible)return null;
  return <div className="cookie-banner"><p>This website uses cookies, pixel tags, and local storage for performance, personalization, and marketing purposes. We use our own cookies and some from third parties. Only essential cookies are turned on by default. <a href="#contact">Cookies settings</a></p><div><button onClick={()=>choose("rejected")}>Do not allow cookies</button><button className="allow" onClick={()=>choose("accepted")}>Allow all cookies</button><button className="close-cookie" onClick={()=>choose("closed")} aria-label="Close"><X size={18}/></button></div></div>;
}

function Footer(){return <footer className="footer"><div className="footer-inner section-shell">
  <div className="footer-about"><Logo/><p>Based in Boca Raton, Husky Haulers Moving &amp; Hauling serves customers throughout Palm Beach, Broward, and nearby counties.</p><div className="footer-credentials"><span>Insured</span><span>IM 150062</span><span>USDOT 6241089</span></div></div>
  <div className="footer-column"><h3>Quick Links</h3><a href="#home">Home</a><a href="#about">About Us</a><a href="#services">Services</a><a href="#work">Jobs We’ve Completed</a><a href="#areas">Service Area</a><a href="#contact">Contact Us</a></div>
  <div className="footer-column"><h3>Contact Info</h3><p>Husky Haulers Moving &amp; Hauling Boca Raton, FL</p><a href="mailto:huskyhaulersmoving@gmail.com">huskyhaulersmoving@gmail.com</a><a href="tel:+15618781195">(561) 878-1195</a></div>
  <div className="footer-column"><h3>Business Hours</h3><p>Sun - Thus : 7:00 AM–9:00 PM</p><p>Friday: 7:00 AM–5:00 PM</p><p>Saturday: <b className="closed">Closed</b></p></div>
  </div><small>© {new Date().getFullYear()} Husky Haulers Moving &amp; Hauling. All Rights Reserved.</small></footer>}

export default function App(){
  useEffect(() => {
    // Add reveal effects to the existing page elements without changing the layout.
    const revealGroups = [
      { selector: ".hero .guarantee, .hero h1, .hero-copy, .hero > .btn, .hero-photo, .trust-strip", direction: "up" },
      { selector: ".about-photo, .rating-box", direction: "left" },
      { selector: ".about-content", direction: "up" },
      { selector: ".verified", direction: "right" },
      { selector: ".services-intro", direction: "left" },
      { selector: ".service-card", direction: "up", stagger: 90 },
      { selector: ".small-heading", direction: "up" },
      { selector: ".small-worker", direction: "left" },
      { selector: ".small-options article", direction: "right", stagger: 130 },
      { selector: ".box-art", direction: "right" },
      { selector: ".steps > .eyebrow, .steps > h2, .steps > .steps-sub, .steps > .btn", direction: "up" },
      { selector: ".step", direction: "up", stagger: 140 },
      { selector: ".section-heading", direction: "up" },
      { selector: ".gallery-grid img", direction: "up", stagger: 65 },
      { selector: ".testimonial-head", direction: "up" },
      { selector: ".review-card", direction: "up", stagger: 120 },
      { selector: ".areas-bg", direction: "up" },
      { selector: ".faq > .eyebrow, .faq > h2, .faq-sub, .faq-grid, .faq > .btn", direction: "up" },
      { selector: ".contact-info", direction: "left" },
      { selector: ".estimate-form", direction: "right" }
    ];

    const observed = [];
    revealGroups.forEach(({ selector, direction, stagger = 0 }) => {
      document.querySelectorAll(selector).forEach((element, index) => {
        element.dataset.reveal = "true";
        element.dataset.direction = direction;
        if (stagger) element.style.setProperty("--reveal-delay", `${index * stagger}ms`);
        observed.push(element);
      });
    });

    if (!("IntersectionObserver" in window)) {
      observed.forEach(element => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -45px 0px" });

    observed.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return <><Header/><main><Hero/><About/><Services/><SmallMoves/><Steps/><Gallery/><Testimonials/><Areas/><FAQ/><Contact/></main><Footer/><CookieBanner/></>;
}