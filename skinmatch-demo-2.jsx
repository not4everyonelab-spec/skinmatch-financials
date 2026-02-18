import { useState, useRef } from "react";

const LOGO_B64 = "data:image/png;base64,/9j/4AAQSkZJRgABAQAASABIAAD/4QBMRXhpZgAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAB9KADAAQAAAABAAAB9AAAAAD/7QA4UGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAAA4QklNBCUAAAAAABDUHYzZjwCyBOmACZjs+EJ+/8AAEQgB9AH0AwEiAAIRAQMRAf/EAB8AAAEFAQEBAQEBAAAAAAAAAAABAgMEBQYHCAkKC//EALUQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+v/EAB8BAAMBAQEBAQEBAQEAAAAAAAABAgMEBQYHCAkKC//EALURAAIBAgQEAwQHBQQEAAECdwABAgMRBAUhMQYSQVEHYXETIjKBCBRCkaGxwQkjM1LwFWJy0QoWJDThJfEXGBkaJicoKSo1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoKDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uLj5OXm5+jp6vLz9PX29/j5+v/bAEMAAQEBAQEBAgEBAgMCAgIDBAMDAwMEBgQEBAQEBgcGBgYGBgYHBwcHBwcHBwgICAgICAkJCQkJCwsLCwsLCwsLC//bAEMBAgICAwMDBQMDBQsIBggLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLC//dAAQAIP/aAAwDAQACEQMRAD8A/v4ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/Q/v4ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/R/v4ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/S/v4ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/T/v4ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/U/v4ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKIAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA/v4ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiikOccUAfmh8CvFb/Df/AIKSfG39nnUozBD440rQPiZpTdPOkMH9gaijdsBP7NsXPvce4r9MK/JL4bTJ8df+Cw/jv4maBmTQ/gp4CtPA0lygzFNrniS5j1W8gD9Ga0tLWwLAE7Tc4ODxX620AFFFFABRRRQAUUUUAFfn1/wVe+MFt8B/+Camxz+KUt2LKfT/AAXrEVnL3+3Xdu9vaKv+09xLGqjuxAr9Ba/HX/gpsk/7Qfxu/Z//AOCe1n5s0fjLxZH418Sxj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";

const SKIN_TYPES = {
  oily:        { label:"Piel Grasa",     tag:"TIPO GRASO",    accent:"#8B6A4E", score:82, description:"Producción elevada de sebo. Poros visibles y brillo constante a lo largo del día.", indicators:["Brillo excesivo","Poros dilatados","Tendencia a granitos","Maquillaje poco duradero"] },
  dry:         { label:"Piel Seca",      tag:"TIPO SECO",     accent:"#B07A5A", score:76, description:"Falta de hidratación y lípidos. Tendencia a la descamación y sensación de tirantez.", indicators:["Tirantez facial","Descamación leve","Poros finos","Textura rugosa"] },
  combination: { label:"Piel Mixta",     tag:"TIPO MIXTO",    accent:"#7A6E8A", score:90, description:"Zona T grasa con mejillas normales o secas. El tipo más común en mujeres jóvenes.", indicators:["Zona T brillante","Mejillas normales","Poros en nariz","Equilibrio variable"] },
  sensitive:   { label:"Piel Sensible",  tag:"TIPO SENSIBLE", accent:"#C98A8A", score:88, description:"Reactividad elevada ante estímulos externos. Requiere productos suaves y sin irritantes.", indicators:["Rojeces frecuentes","Picor o ardor","Reacción a productos","Piel delicada"] },
  normal:      { label:"Piel Normal",    tag:"TIPO NORMAL",   accent:"#7A9B8A", score:94, description:"Equilibrio perfecto entre hidratación y sebo. Piel saludable sin problemáticas marcadas.", indicators:["Aspecto uniforme","Poros apenas visibles","Sin brillos ni sequedad","Textura suave"] },
};

const RECOMMENDATIONS = {
  oily:        [ { name:"Gel limpiador purificante",   brand:"La Roche-Posay", range:"Accesible", price:"€12", action:"Limpia el exceso de sebo sin resecar" }, { name:"Sérum niacinamida 10%", brand:"The Ordinary", range:"Accesible", price:"€8", action:"Regula la producción de sebo y minimiza poros" }, { name:"Hidratante oil-free SPF30", brand:"Neutrogena", range:"Media", price:"€22", action:"Hidrata sin añadir grasa, protege del sol" } ],
  dry:         [ { name:"Crema limpiadora rica",        brand:"CeraVe",         range:"Accesible", price:"€14", action:"Limpia respetando la barrera cutánea" }, { name:"Ácido hialurónico + B5", brand:"The Ordinary", range:"Accesible", price:"€10", action:"Hidratación profunda en capas" }, { name:"Crema barrera nutritiva", brand:"Avène", range:"Media", price:"€28", action:"Restaura lípidos y sella la hidratación" } ],
  combination: [ { name:"Espuma limpiadora equilibrante",brand:"Bioderma",      range:"Media",     price:"€18", action:"Limpieza adaptada a zonas mixtas" }, { name:"Tónico con ácido glicólico", brand:"COSRX", range:"Media", price:"€20", action:"Uniformiza textura en zona T y mejillas" }, { name:"Gel-crema hidratante ligero", brand:"Kiehl's", range:"Alta gama", price:"€45", action:"Hidratación diferenciada para cada zona" } ],
  sensitive:   [ { name:"Agua micelar calmante",        brand:"Avène",          range:"Accesible", price:"€11", action:"Limpieza sin frotar ni irritar" }, { name:"Sérum calmante con centella", brand:"Purito", range:"Accesible", price:"€15", action:"Reduce rojeces y refuerza barrera" }, { name:"Crema de confort sin fragancia", brand:"La Roche-Posay", range:"Media", price:"€24", action:"Calma y protege pieles reactivas" } ],
  normal:      [ { name:"Gel limpiador suave",          brand:"CeraVe",         range:"Accesible", price:"€10", action:"Mantiene el equilibrio natural de la piel" }, { name:"Vitamina C 15%", brand:"SkinCeuticals", range:"Alta gama", price:"€175", action:"Luminosidad y protección antioxidante" }, { name:"Hidratante con SPF50", brand:"Heliocare", range:"Alta gama", price:"€38", action:"Prevención y cuidado anti-edad diario" } ],
};

const RANGE = {
  "Accesible": { bg:"#F5F0EA", color:"#7A6040", border:"#DDD0BA" },
  "Media":     { bg:"#EFECF4", color:"#5C4E6E", border:"#CEC4DE" },
  "Alta gama": { bg:"#FBF0EC", color:"#8B4A4A", border:"#E8C4B8" },
};

export default function SkinMatchDemo() {
  const [step, setStep]       = useState("upload");
  const [image, setImage]     = useState(null);
  const [skinType, setSkinType] = useState(null);
  const [progress, setProgress] = useState(0);
  const [tab, setTab]         = useState("diagnosis");
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef();

  const handleFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const r = new FileReader();
    r.onload = (e) => { setImage(e.target.result); scan(); };
    r.readAsDataURL(file);
  };

  const scan = () => {
    setStep("scanning"); setProgress(0);
    const types = Object.keys(SKIN_TYPES);
    const chosen = types[Math.floor(Math.random() * types.length)];
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 7 + 3;
      if (p >= 100) { p = 100; clearInterval(iv); setTimeout(() => { setSkinType(chosen); setStep("result"); }, 450); }
      setProgress(Math.min(p, 100));
    }, 95);
  };

  const reset = () => { setStep("upload"); setImage(null); setSkinType(null); setProgress(0); setTab("diagnosis"); };

  const skin = skinType ? SKIN_TYPES[skinType] : null;
  const recs = skinType ? RECOMMENDATIONS[skinType] : [];

  return (
    <div style={{ minHeight:"100vh", background:"#FAF8F5", color:"#1C1410", fontFamily:"'Cormorant Garamond',Georgia,serif", position:"relative", overflow:"hidden" }}>

      {/* Warm gradient bg */}
      <div style={{ position:"fixed", inset:0, pointerEvents:"none",
        background:"radial-gradient(ellipse 65% 55% at 80% 5%, rgba(218,198,175,0.18) 0%, transparent 65%), radial-gradient(ellipse 55% 60% at 12% 95%, rgba(220,205,188,0.14) 0%, transparent 65%)" }} />

      {/* ── HEADER ── */}
      <header style={{
        display:"flex", alignItems:"center", justifyContent:"space-between",
        padding:"18px 52px", borderBottom:"1px solid rgba(180,155,130,0.2)",
        background:"rgba(250,248,245,0.88)", backdropFilter:"blur(14px)",
        position:"sticky", top:0, zIndex:20,
      }}>
        <img src={LOGO_B64} alt="SkinMatch" style={{ height:"54px", objectFit:"contain" }} />
        <div style={{
          border:"1px solid rgba(170,145,120,0.38)", borderRadius:"2px",
          padding:"5px 16px", fontSize:"10px", letterSpacing:"2.5px", color:"#9A856A",
        }}>
          ANÁLISIS IA · DEMO
        </div>
      </header>

      <main style={{ maxWidth:"860px", margin:"0 auto", padding:"58px 28px 88px" }}>

        {/* ── UPLOAD ── */}
        {step === "upload" && (
          <div style={{ animation:"fadeUp .5s ease both" }}>
            <div style={{ textAlign:"center", marginBottom:"52px" }}>
              <p style={{ fontSize:"10px", letterSpacing:"3.5px", color:"#B09A82", marginBottom:"18px" }}>TECNOLOGÍA DE DIAGNÓSTICO FACIAL</p>
              <h1 style={{ fontSize:"clamp(34px,5vw,56px)", fontWeight:400, lineHeight:1.1, color:"#1C1410", marginBottom:"20px" }}>
                Tu piel, analizada<br /><span style={{ color:"#B09A82" }}>con precisión</span>
              </h1>
              <p style={{ fontSize:"17px", color:"#7A6A58", maxWidth:"440px", margin:"0 auto", lineHeight:1.85, fontStyle:"italic" }}>
                Sube una foto de tu rostro y nuestra IA identificará tu tipo de piel con los productos perfectos para ti.
              </p>
            </div>

            <div style={{ maxWidth:"500px", margin:"0 auto" }}>
              <div
                onClick={() => fileRef.current.click()}
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
                style={{
                  border:`1.5px dashed ${dragging ? "#8B7A68" : "rgba(170,148,125,0.45)"}`,
                  borderRadius:"4px", padding:"68px 40px", textAlign:"center", cursor:"pointer",
                  background: dragging ? "rgba(210,190,170,0.1)" : "rgba(255,255,255,0.55)",
                  transition:"all .3s ease",
                }}>
                <input ref={fileRef} type="file" accept="image/*" style={{ display:"none" }} onChange={(e) => handleFile(e.target.files[0])} />
                <div style={{ fontSize:"36px", marginBottom:"18px", opacity:0.5, lineHeight:1 }}>◎</div>
                <p style={{ fontSize:"18px", color:"#4A3C30", marginBottom:"10px" }}>Sube una foto de tu rostro</p>
                <p style={{ fontSize:"12px", letterSpacing:"1px", color:"#B09A82" }}>JPG · PNG · Sin filtros · Buena iluminación</p>
              </div>

              <div style={{ display:"flex", justifyContent:"center", gap:"28px", marginTop:"26px" }}>
                {["Análisis inmediato","100% privado","Gratuito en demo"].map(t => (
                  <span key={t} style={{ fontSize:"12px", color:"#9A8878", letterSpacing:"0.5px" }}>· {t}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── SCANNING ── */}
        {step === "scanning" && (
          <div style={{ animation:"fadeUp .4s ease both" }}>
            <div style={{ textAlign:"center", marginBottom:"40px" }}>
              <p style={{ fontSize:"10px", letterSpacing:"3px", color:"#B09A82", marginBottom:"12px" }}>PROCESANDO IMAGEN</p>
              <h2 style={{ fontSize:"32px", fontWeight:400, color:"#1C1410" }}>Analizando tu piel…</h2>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"48px", alignItems:"start" }}>
              {image && (
                <div style={{ position:"relative", borderRadius:"4px", overflow:"hidden", boxShadow:"0 6px 36px rgba(0,0,0,0.09)" }}>
                  <img src={image} alt="" style={{ width:"100%", display:"block", filter:"brightness(.95) saturate(.88)" }} />
                  <div style={{ position:"absolute", inset:0, background:"linear-gradient(180deg,transparent 0%,rgba(180,148,118,.12) 50%,transparent 100%)", animation:"scanLine 2s ease-in-out infinite" }} />
                  {["top left","top right","bottom left","bottom right"].map(pos => {
                    const [v,h] = pos.split(" ");
                    return <div key={pos} style={{ position:"absolute",[v]:"13px",[h]:"13px", width:"19px", height:"19px",
                      borderTop:v==="top"?"1.5px solid #8B7A68":"none", borderBottom:v==="bottom"?"1.5px solid #8B7A68":"none",
                      borderLeft:h==="left"?"1.5px solid #8B7A68":"none", borderRight:h==="right"?"1.5px solid #8B7A68":"none" }} />;
                  })}
                </div>
              )}

              <div style={{ paddingTop:"6px" }}>
                <div style={{ marginBottom:"28px" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"8px" }}>
                    <span style={{ fontSize:"11px", color:"#9A8878", letterSpacing:"1px" }}>PROGRESO</span>
                    <span style={{ fontSize:"13px", color:"#4A3C30" }}>{Math.round(progress)}%</span>
                  </div>
                  <div style={{ height:"2px", background:"rgba(180,155,130,0.22)", borderRadius:"1px", overflow:"hidden" }}>
                    <div style={{ height:"100%", width:`${progress}%`, background:"linear-gradient(90deg,#8B7A68,#C4A882)", transition:"width .08s linear" }} />
                  </div>
                </div>

                {[
                  { label:"Detección del contorno facial", t:18 },
                  { label:"Análisis de textura y poros",   t:38 },
                  { label:"Evaluación del nivel de sebo",  t:58 },
                  { label:"Diagnóstico del tipo de piel",  t:78 },
                  { label:"Generando recomendaciones",     t:93 },
                ].map(({ label, t }) => (
                  <div key={label} style={{ display:"flex", alignItems:"center", gap:"13px", marginBottom:"14px", opacity:progress>=t?1:0.25, transition:"opacity .35s ease" }}>
                    <div style={{ width:"19px", height:"19px", borderRadius:"50%", flexShrink:0,
                      background:progress>=t?"#8B7A68":"transparent",
                      border:`1.5px solid ${progress>=t?"#8B7A68":"rgba(170,148,125,.35)"}`,
                      display:"flex", alignItems:"center", justifyContent:"center",
                      fontSize:"10px", color:"white", transition:"all .3s" }}>
                      {progress>=t?"✓":""}
                    </div>
                    <span style={{ fontSize:"14px", color:"#5A4A3A", fontStyle:progress>=t?"normal":"italic" }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── RESULT ── */}
        {step === "result" && skin && (
          <div style={{ animation:"fadeUp .5s ease both" }}>

            {/* Hero */}
            <div style={{ display:"grid", gridTemplateColumns:"auto 1fr", gap:"40px", alignItems:"start",
              background:"rgba(255,255,255,0.72)", border:"1px solid rgba(180,155,130,0.2)",
              borderRadius:"4px", padding:"36px", marginBottom:"32px",
              boxShadow:"0 4px 28px rgba(0,0,0,0.05)" }}>
              {image && (
                <div style={{ position:"relative", width:"148px", borderRadius:"4px", overflow:"hidden", boxShadow:"0 4px 18px rgba(0,0,0,0.1)" }}>
                  <img src={image} alt="" style={{ width:"100%", display:"block" }} />
                  <div style={{ position:"absolute", bottom:0, left:0, right:0, background:"rgba(250,248,245,0.93)", borderTop:"1px solid rgba(180,155,130,.3)", textAlign:"center", padding:"7px", fontSize:"9px", letterSpacing:"1.5px", color:"#8B7A68" }}>{skin.tag}</div>
                </div>
              )}

              <div>
                <p style={{ fontSize:"10px", letterSpacing:"3px", color:"#B09A82", marginBottom:"10px" }}>RESULTADO DEL ANÁLISIS · SKINMATCH</p>
                <h2 style={{ fontSize:"42px", fontWeight:400, color:"#1C1410", marginBottom:"6px" }}>{skin.label}</h2>

                <div style={{ display:"inline-flex", alignItems:"center", gap:"8px", marginBottom:"16px",
                  background:"rgba(180,155,130,0.1)", borderRadius:"2px", padding:"5px 14px",
                  border:"1px solid rgba(180,155,130,0.28)" }}>
                  <div style={{ width:"6px", height:"6px", borderRadius:"50%", background:skin.accent }} />
                  <span style={{ fontSize:"12px", color:skin.accent, letterSpacing:"1px" }}>{skin.score}% de coincidencia</span>
                </div>

                <p style={{ fontSize:"16px", color:"#6A5A48", lineHeight:1.82, marginBottom:"20px", fontStyle:"italic" }}>{skin.description}</p>

                <div style={{ display:"flex", flexWrap:"wrap", gap:"8px" }}>
                  {skin.indicators.map(ind => (
                    <span key={ind} style={{ background:"rgba(250,246,240,.85)", border:"1px solid rgba(180,155,130,.22)", borderRadius:"2px", padding:"4px 12px", fontSize:"12px", color:"#7A6A58", letterSpacing:"0.5px" }}>· {ind}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div style={{ display:"flex", borderBottom:"1px solid rgba(180,155,130,0.22)", marginBottom:"26px" }}>
              {[["diagnosis","Diagnóstico"],["products","Productos"],["routine","Rutina diaria"]].map(([id,label]) => (
                <button key={id} onClick={() => setTab(id)} style={{
                  padding:"11px 24px", border:"none",
                  borderBottom:tab===id?`2px solid #8B7A68`:"2px solid transparent",
                  background:"transparent", cursor:"pointer",
                  fontFamily:"'Cormorant Garamond',Georgia,serif",
                  fontSize:"15px", color:tab===id?"#3A2C20":"#9A8878",
                  letterSpacing:"0.5px", transition:"all .2s", marginBottom:"-1px",
                }}>{label}</button>
              ))}
            </div>

            {/* Tab: Diagnosis */}
            {tab === "diagnosis" && (
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"14px" }}>
                {[
                  { label:"Nivel de hidratación", value:skinType==="dry"?32:skinType==="oily"?68:57, color:"#7A9B8A" },
                  { label:"Producción de sebo",   value:skinType==="oily"?85:skinType==="dry"?18:50, color:"#8B7A68" },
                  { label:"Sensibilidad cutánea", value:skinType==="sensitive"?88:30,                color:"#C98A8A" },
                  { label:"Uniformidad del tono", value:skinType==="normal"?90:64,                   color:"#7A6E8A" },
                ].map(({ label, value, color }) => (
                  <div key={label} style={{ background:"rgba(255,255,255,0.72)", border:"1px solid rgba(180,155,130,0.2)", borderRadius:"4px", padding:"24px" }}>
                    <p style={{ fontSize:"10px", letterSpacing:"1.5px", color:"#9A8878", marginBottom:"14px" }}>{label.toUpperCase()}</p>
                    <p style={{ fontSize:"36px", fontWeight:400, color, marginBottom:"12px" }}>
                      {value}<span style={{ fontSize:"15px", color:"rgba(0,0,0,0.22)" }}>/100</span>
                    </p>
                    <div style={{ height:"2px", background:"rgba(180,155,130,0.18)", borderRadius:"1px", overflow:"hidden" }}>
                      <div style={{ height:"100%", width:`${value}%`, background:color, borderRadius:"1px", transition:"width 1.2s ease" }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tab: Products */}
            {tab === "products" && (
              <div style={{ display:"flex", flexDirection:"column", gap:"12px" }}>
                {recs.map((rec, i) => {
                  const rs = RANGE[rec.range];
                  return (
                    <div key={i} style={{ background:"rgba(255,255,255,0.72)", border:"1px solid rgba(180,155,130,0.2)", borderRadius:"4px", padding:"22px 26px", display:"grid", gridTemplateColumns:"1fr auto", gap:"18px", alignItems:"center" }}>
                      <div>
                        <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"5px" }}>
                          <span style={{ fontSize:"18px", color:"#2A1C10" }}>{rec.name}</span>
                          <span style={{ background:rs.bg, color:rs.color, border:`1px solid ${rs.border}`, borderRadius:"2px", padding:"2px 10px", fontSize:"10px", letterSpacing:"1px" }}>{rec.range.toUpperCase()}</span>
                        </div>
                        <p style={{ fontSize:"11px", letterSpacing:"1px", color:"#9A8878", marginBottom:"6px" }}>{rec.brand}</p>
                        <p style={{ fontSize:"14px", color:"#6A5A48", fontStyle:"italic" }}>{rec.action}</p>
                      </div>
                      <div style={{ textAlign:"right" }}>
                        <p style={{ fontSize:"28px", color:skin.accent, marginBottom:"10px" }}>{rec.price}</p>
                        <button style={{ background:"transparent", border:`1px solid ${skin.accent}`, color:skin.accent, borderRadius:"2px", padding:"6px 18px", fontSize:"12px", cursor:"pointer", letterSpacing:"1px", fontFamily:"'Cormorant Garamond',Georgia,serif" }}>Ver producto</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Tab: Routine */}
            {tab === "routine" && (
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"14px" }}>
                {[
                  { time:"Mañana", icon:"◎", steps:["Limpieza suave","Tónico o agua micelar","Sérum activo","Hidratante ligero","Protección solar SPF 50"] },
                  { time:"Noche",  icon:"◑", steps:["Doble limpieza","Exfoliación (2x/semana)","Sérum reparador","Contorno de ojos","Crema nutritiva nocturna"] },
                ].map(({ time, icon, steps }) => (
                  <div key={time} style={{ background:"rgba(255,255,255,0.72)", border:"1px solid rgba(180,155,130,0.2)", borderRadius:"4px", padding:"28px" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"22px" }}>
                      <span style={{ fontSize:"20px", color:"#8B7A68" }}>{icon}</span>
                      <span style={{ fontSize:"22px", color:"#2A1C10" }}>{time}</span>
                    </div>
                    {steps.map((s, idx) => (
                      <div key={s} style={{ display:"flex", alignItems:"start", gap:"14px", padding:"10px 0", borderBottom:"1px solid rgba(180,155,130,0.14)" }}>
                        <span style={{ fontSize:"11px", color:"#C4A882", minWidth:"18px", marginTop:"2px" }}>0{idx+1}</span>
                        <span style={{ fontSize:"14px", color:"#5A4A3A", fontStyle:"italic" }}>{s}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}

            {/* CTA */}
            <div style={{ marginTop:"38px", textAlign:"center", background:"rgba(255,255,255,0.65)", border:"1px solid rgba(180,155,130,0.22)", borderRadius:"4px", padding:"40px" }}>
              <p style={{ fontSize:"10px", letterSpacing:"3px", color:"#B09A82", marginBottom:"12px" }}>SKINMATCH PREMIUM</p>
              <h3 style={{ fontSize:"26px", fontWeight:400, color:"#1C1410", marginBottom:"10px" }}>¿Quieres un análisis completo y personalizado?</h3>
              <p style={{ fontSize:"15px", color:"#7A6A58", fontStyle:"italic", marginBottom:"28px", lineHeight:1.8 }}>
                Accede a diagnósticos ilimitados, seguimiento mensual de tu piel<br />y descuentos exclusivos con nuestras marcas afiliadas.
              </p>
              <div style={{ display:"flex", gap:"14px", justifyContent:"center", flexWrap:"wrap" }}>
                <button onClick={reset} style={{ background:"transparent", border:"1px solid rgba(170,148,125,0.5)", color:"#8B7A68", borderRadius:"2px", padding:"12px 28px", fontSize:"14px", cursor:"pointer", fontFamily:"'Cormorant Garamond',Georgia,serif", letterSpacing:"0.5px" }}>← Nuevo análisis</button>
                <button style={{ background:"#3A2C20", border:"none", color:"#FAF8F5", borderRadius:"2px", padding:"12px 38px", fontSize:"15px", cursor:"pointer", fontFamily:"'Cormorant Garamond',Georgia,serif", letterSpacing:"1px" }}>Empezar con SkinMatch</button>
              </div>
            </div>
          </div>
        )}
      </main>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
        @keyframes scanLine { 0%,100%{transform:translateY(-150%)} 50%{transform:translateY(200%)} }
      `}</style>
    </div>
  );
}
