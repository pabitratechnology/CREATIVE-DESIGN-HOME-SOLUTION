import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaCalculator,
  FaCheckCircle,
  FaChevronLeft,
  FaChevronRight,
  FaDownload,
  FaInfoCircle,
  FaLayerGroup,
  FaMapMarkerAlt,
  FaBoxOpen,
  FaWhatsapp
} from 'react-icons/fa';
import { MdArchitecture, MdOutlineDesignServices } from 'react-icons/md';
import '../css/pages/calculator.css';

const PACKAGES=[
  {id:'essential',name:'Essential',rate:1999,description:'Practical construction with dependable standard finishes.',features:['Core construction scope','Standard finish selections','Clear itemised estimate']},
  {id:'classic',name:'Classic',rate:2199,description:'A balanced package with upgraded fittings and finish options.',features:['Enhanced fixture selection','More finish choices','Coordinated build stages']},
  {id:'premium',name:'Premium',rate:2350,description:'A refined specification with premium finish detailing.',features:['Premium finish allowance','Upgraded fittings','Additional detailing']},
  {id:'signature',name:'Signature',rate:2850,description:'A high-specification package for a more tailored home.',features:['Expanded finish selection','Custom detailing allowance','Premium specification options']}
];

const OPTIONAL_WORKS=[
  {id:'kitchen',label:'Modular kitchen work'},
  {id:'interiors',label:'Interior design and finishing'},
  {id:'compound',label:'Compound wall'},
  {id:'borewell',label:'Borewell'},
  {id:'solar',label:'Solar water heating'},
  {id:'other',label:'Other optional construction work'}
];

const STEPS=['PLOT & FLOORS','PACKAGE','OPTIONAL WORK','ESTIMATE'];
const STEP_ICONS=[FaMapMarkerAlt,FaLayerGroup,FaBoxOpen,MdOutlineDesignServices];
const formatCurrency=value=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(Number.isFinite(value)?value:0);
const positiveNumber=value=>Math.max(0,Number.parseFloat(value)||0);

export default function Calculator() {
  const [step,setStep]=useState(0);
  const [plotArea,setPlotArea]=useState('600');
  const [builtUpArea,setBuiltUpArea]=useState('600');
  const [floors,setFloors]=useState('1');
  const [parkingArea,setParkingArea]=useState('');
  const [selectedPackage,setSelectedPackage]=useState('essential');
  const [selectedExtras,setSelectedExtras]=useState({});
  const [extraAmounts,setExtraAmounts]=useState({});
  const [otherWorkName,setOtherWorkName]=useState('');
  const [error,setError]=useState('');
  const [pdfError,setPdfError]=useState('');

  const packageOption=PACKAGES.find(item=>item.id===selectedPackage)||PACKAGES[0];
  const area=positiveNumber(builtUpArea);
  const floorCount=positiveNumber(floors);
  const parking=positiveNumber(parkingArea);
  const builtUpTotal=area*floorCount;
  const builtUpCost=builtUpTotal*packageOption.rate;
  const parkingCost=parking*packageOption.rate;
  const extraTotal=OPTIONAL_WORKS.reduce((total,work)=>total+(selectedExtras[work.id]?positiveNumber(extraAmounts[work.id]):0),0);
  const totalCost=builtUpCost+parkingCost+extraTotal;
  const enabledExtras=OPTIONAL_WORKS.filter(work=>selectedExtras[work.id]);

  const selectPreset=(setter,value)=>setter(String(value));
  const toggleExtra=id=>setSelectedExtras(current=>({...current,[id]:!current[id]}));
  const setExtraAmount=(id,value)=>setExtraAmounts(current=>({...current,[id]:value}));

  const goNext=()=>{
    if(step===0){
      if(positiveNumber(plotArea)===0||area===0){
        setError('Enter a plot area and built-up area greater than zero to continue.');
        return;
      }
      if(parking>0&&parking<200){
        setError('Covered parking must be at least 200 sq ft, or leave it blank.');
        return;
      }
    }
    if(step===2){
      const incompleteWork=OPTIONAL_WORKS.find(work=>selectedExtras[work.id]&&positiveNumber(extraAmounts[work.id])===0);
      if(incompleteWork){
        setError(`Enter a quoted amount for ${incompleteWork.label}, or unselect it.`);
        return;
      }
      if(selectedExtras.other&&!otherWorkName.trim()){
        setError('Describe the other optional work, or unselect it.');
        return;
      }
    }
    setError('');
    setStep(current=>Math.min(current+1,3));
  };
  const goBack=()=>{setError('');setStep(current=>Math.max(current-1,0))};

  const sendWhatsApp=()=>{
    const extraLines=enabledExtras.map(work=>{
      const label=work.id==='other'&&otherWorkName?otherWorkName:work.label;
      return `${label}: ${formatCurrency(positiveNumber(extraAmounts[work.id]))}`;
    });
    const message=[
      'Construction estimate enquiry',
      `Plot: ${plotArea} sq ft`,
      `Built-up: ${area} sq ft x ${floorCount} floor(s) = ${builtUpTotal} sq ft`,
      `Package: ${packageOption.name} (${formatCurrency(packageOption.rate)} / sq ft)`,
      `Home construction: ${formatCurrency(builtUpCost)}`,
      ...(parking?[`Parking: ${parking} sq ft - ${formatCurrency(parkingCost)}`]:[]),
      ...extraLines,
      `Estimated total: ${formatCurrency(totalCost)}`,
      'Please contact me to confirm the final scope and estimate.'
    ].join('\n');
    window.open(`https://wa.me/917978032577?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');
  };

  const downloadPdf=async()=>{
    setPdfError('');
    try{
      const {createEstimatePdf}=await import('../utils/createEstimatePdf.js');
      createEstimatePdf({
        plotArea:positiveNumber(plotArea),builtUpArea:area,floors:floorCount,parkingArea:parking,
        packageOption,builtUpTotal,builtUpCost,parkingCost,extras:selectedExtras,extraAmounts,
        otherWorkName,totalCost
      });
    }catch(error){
      console.error('Unable to generate the construction estimate PDF.',error);
      setPdfError('The PDF could not be generated. Please try again or send the estimate through WhatsApp.');
    }
  };

  return (<section className="calculator-section" id="construction-calculator">
    <motion.div className="calculator-container" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.35}}>
      <header className="header-section">
        <span className="calc-eyebrow"><FaCalculator aria-hidden="true"/> Home construction estimator</span>
        <h2 className="main-title">Plan your build with a clear <span>cost estimate</span></h2>
        <p className="subtitle">Choose your area, construction package and optional work to get an instant indicative estimate.</p>
        <div className="stats-grid">
          <div className="stat-item"><div className="stat-value">{formatCurrency(1999)}+</div><div className="stat-label">STARTING RATE / SQ FT</div></div>
          <div className="stat-item"><div className="stat-value">4 Packages</div><div className="stat-label">CHOOSE YOUR FINISH</div></div>
          <div className="stat-item"><div className="stat-value">Instant</div><div className="stat-label">AUTO CALCULATION</div></div>
          <div className="stat-item"><div className="stat-value">PDF</div><div className="stat-label">DOWNLOADABLE ESTIMATE</div></div>
        </div>
      </header>

      <div className="stepper-container" aria-label="Estimate steps">
        <div className="stepper-line" aria-hidden="true"></div>
        {STEPS.map((label,index)=>{
          const Icon=STEP_ICONS[index];
          const state=index===step?'active':index<step?'complete':'';
          return <div className="step-item" key={label} aria-current={index===step?'step':undefined}>
            <div className={`step-icon ${state}`}><Icon size={14} aria-hidden="true"/></div>
            <span className={`step-label ${state}`}>{label}</span>
          </div>;
        })}
      </div>
      <p className="step-subtext">Step {step+1} of 4 — {STEPS[step].toLowerCase()}</p>

      <motion.div className="form-card" key={step} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.2}}>
        {step===0&&<div className="calc-step">
          <div className="card-header"><div className="card-icon-wrapper"><MdArchitecture size={24}/></div><div><h3 className="card-title">Plot, built-up area and floors</h3><p className="card-subtitle">Tell us the plot size and how much you plan to build on each floor.</p></div></div>
          <div className="calc-field">
            <label className="section-label" htmlFor="calc-plot">Plot area (sq ft)</label>
            <input id="calc-plot" type="number" min="1" inputMode="decimal" className="main-input" value={plotArea} onChange={event=>setPlotArea(event.target.value)}/>
            <div className="pill-group">{[600,800,1200,1500,2000,2400].map(value=><button type="button" key={value} className={`pill ${positiveNumber(plotArea)===value?'active':''}`} onClick={()=>selectPreset(setPlotArea,value)}>{value} sqft</button>)}</div>
            <div className="result-box"><div className="result-item"><span className="result-value">{positiveNumber(plotArea).toLocaleString('en-IN')}</span><span className="result-label">SQ. FEET</span></div><div className="result-item"><span className="result-value">{(positiveNumber(plotArea)/9).toFixed(1)}</span><span className="result-label">SQ. YARDS</span></div><div className="result-item"><span className="result-value">{(positiveNumber(plotArea)/435.6).toFixed(2)}</span><span className="result-label">CENTS</span></div></div>
          </div>
          <div className="calc-two-column">
            <div className="calc-field"><label className="section-label" htmlFor="calc-builtup">Built-up area per floor (sq ft)</label><input id="calc-builtup" type="number" min="1" inputMode="decimal" className="main-input" value={builtUpArea} onChange={event=>setBuiltUpArea(event.target.value)}/><div className="pill-group">{[600,800,1000,1200,1500,2000].map(value=><button type="button" key={value} className={`pill ${area===value?'active':''}`} onClick={()=>selectPreset(setBuiltUpArea,value)}>{value} sqft</button>)}</div></div>
            <div className="calc-field"><label className="section-label" htmlFor="calc-floors">Number of floors</label><select id="calc-floors" className="main-input" value={floors} onChange={event=>setFloors(event.target.value)}>{[1,2,3,4,5].map(value=><option key={value} value={value}>{value} {value===1?'floor':'floors'}</option>)}</select><div className="calc-live-total"><span>Total built-up area</span><strong>{builtUpTotal.toLocaleString('en-IN')} sq ft</strong></div></div>
          </div>
          <div className="calc-field parking-field"><label className="section-label" htmlFor="calc-parking">Covered car parking area (optional, min. 200 sq ft)</label><input id="calc-parking" type="number" min="200" inputMode="decimal" className="main-input" placeholder="Leave blank if not required" value={parkingArea} onChange={event=>setParkingArea(event.target.value)}/><p className="helper-text"><FaInfoCircle aria-hidden="true"/> Parking is estimated at the selected package rate. Leave blank to exclude it.</p></div>
        </div>}

        {step===1&&<div className="calc-step"><div className="card-header"><div className="card-icon-wrapper"><FaLayerGroup size={22}/></div><div><h3 className="card-title">Choose a construction package</h3><p className="card-subtitle">Select a starting rate for your automatic estimate.</p></div></div>
          <div className="package-grid">{PACKAGES.map(option=><button type="button" key={option.id} className={`package-card ${selectedPackage===option.id?'selected':''}`} aria-pressed={selectedPackage===option.id} onClick={()=>setSelectedPackage(option.id)}><span className="package-select" aria-hidden="true">{selectedPackage===option.id?'✓':''}</span><span className="package-name">{option.name}</span><span className="package-rate">{formatCurrency(option.rate)}<small> / sq ft</small></span><span className="package-description">{option.description}</span><ul>{option.features.map(feature=><li key={feature}>{feature}</li>)}</ul></button>)}</div>
          <p className="rate-disclaimer"><FaInfoCircle aria-hidden="true"/> Package rates are indicative starting prices for this estimate. Confirm current rates, specifications and inclusions with the construction team.</p>
        </div>}

        {step===2&&<div className="calc-step"><div className="card-header"><div className="card-icon-wrapper"><MdOutlineDesignServices size={23}/></div><div><h3 className="card-title">Optional construction work</h3><p className="card-subtitle">Select extra work and enter its quoted allowance. Leave unselected if not required.</p></div></div>
          <div className="extras-list">{OPTIONAL_WORKS.map(work=><div className={`extra-row ${selectedExtras[work.id]?'checked':''}`} key={work.id}><label className="extra-choice"><input type="checkbox" checked={Boolean(selectedExtras[work.id])} onChange={()=>toggleExtra(work.id)}/><span className="extra-copy"><strong>{work.label}</strong><small>Add it to the estimate only when it is part of your project.</small></span></label>{selectedExtras[work.id]&&<div className="extra-input-wrap">{work.id==='other'&&<input className="extra-name" type="text" placeholder="Describe this work" aria-label="Describe other optional construction work" value={otherWorkName} onChange={event=>setOtherWorkName(event.target.value)}/>}<label className="sr-only" htmlFor={`extra-${work.id}`}>Quoted amount for {work.label}, in rupees</label><span aria-hidden="true">₹</span><input id={`extra-${work.id}`} type="number" min="0" inputMode="decimal" placeholder="Quoted amount" value={extraAmounts[work.id]||''} onChange={event=>setExtraAmount(work.id,event.target.value)}/></div>}</div>)}</div>
          <div className="extras-total"><span>Selected optional work</span><strong>{formatCurrency(extraTotal)}</strong></div>
        </div>}

        {step===3&&<div className="calc-step estimate-step"><div className="card-header"><div className="card-icon-wrapper"><FaCheckCircle size={22}/></div><div><h3 className="card-title">Your construction estimate</h3><p className="card-subtitle">Review your selections, then download a PDF or send this estimate on WhatsApp.</p></div></div>
          <div className="estimate-summary"><div className="estimate-summary-top"><div><span className="section-label">SELECTED PACKAGE</span><strong>{packageOption.name}</strong></div><div><span className="section-label">RATE</span><strong>{formatCurrency(packageOption.rate)} / sq ft</strong></div></div>
            <div className="estimate-line"><span>Built-up area ({area.toLocaleString('en-IN')} sq ft × {floorCount} floor{floorCount===1?'':'s'})</span><strong>{builtUpTotal.toLocaleString('en-IN')} sq ft</strong></div>
            <div className="estimate-line"><span>Home construction</span><strong>{formatCurrency(builtUpCost)}</strong></div>
            {parking>0&&<div className="estimate-line"><span>Covered parking ({parking.toLocaleString('en-IN')} sq ft)</span><strong>{formatCurrency(parkingCost)}</strong></div>}
            {enabledExtras.map(work=><div className="estimate-line" key={work.id}><span>{work.id==='other'&&otherWorkName?otherWorkName:work.label}</span><strong>{formatCurrency(positiveNumber(extraAmounts[work.id]))}</strong></div>)}
            <div className="estimate-line estimate-total"><span>Indicative estimate total</span><strong>{formatCurrency(totalCost)}</strong></div>
          </div>
          <p className="estimate-disclaimer">Indicative estimate only. Final cost depends on approved drawings, site conditions, material choices, optional-work scope, taxes and the final written quotation.</p>
          <div className="estimate-actions"><button type="button" className="next-btn pdf-btn" onClick={downloadPdf}><FaDownload aria-hidden="true"/> Download PDF Estimate</button><button type="button" className="next-btn whatsapp-btn" onClick={sendWhatsApp}><FaWhatsapp aria-hidden="true"/> Enquire on WhatsApp</button></div>
          {pdfError&&<p className="calc-error" role="alert">{pdfError}</p>}
        </div>}
      </motion.div>

      {error&&<p className="calc-error" role="alert">{error}</p>}
      <div className="calc-navigation">
        {step>0&&<button type="button" className="back-btn" onClick={goBack}><FaChevronLeft aria-hidden="true"/> Back</button>}
        {step<3&&<button type="button" className="next-btn" onClick={goNext}>{step===2?'View Estimate':'Continue'} <FaChevronRight aria-hidden="true"/></button>}
      </div>
    </motion.div>
  </section>);
}
