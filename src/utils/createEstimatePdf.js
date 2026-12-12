import { jsPDF } from 'jspdf';

const OPTIONAL_WORK_LABELS={
  kitchen:'Modular kitchen work',
  interiors:'Interior design and finishing',
  compound:'Compound wall',
  borewell:'Borewell',
  solar:'Solar water heating',
  other:'Other optional construction work'
};

const formatCurrency=value=>`INR ${Math.round(Number.isFinite(value)?value:0).toLocaleString('en-IN')}`;

export function createEstimatePdf({plotArea,builtUpArea,floors,parkingArea,packageOption,builtUpTotal,builtUpCost,parkingCost,extras,extraAmounts,otherWorkName,totalCost}) {
  const pdf=new jsPDF();
  let y=20;
  const addLine=(text,size=11,bold=false)=>{
    pdf.setFont('helvetica',bold?'bold':'normal');
    pdf.setFontSize(size);
    const wrapped=pdf.splitTextToSize(String(text),180);
    if(y+wrapped.length*6>278){pdf.addPage();y=20}
    pdf.text(wrapped,15,y);
    y+=wrapped.length*6+2;
  };
  addLine('CREATIVE DESIGN & HOME SOLUTION',17,true);
  addLine('Indicative House Construction Estimate',13,true);
  addLine(`Prepared: ${new Date().toLocaleDateString('en-IN')}`);
  y+=3;
  addLine('PROJECT DETAILS',12,true);
  addLine(`Plot area: ${plotArea} sq ft`);
  addLine(`Built-up area: ${builtUpArea} sq ft x ${floors} floor(s) = ${builtUpTotal} sq ft`);
  addLine(`Package: ${packageOption.name} - INR ${packageOption.rate.toLocaleString('en-IN')} / sq ft`);
  addLine(`Covered parking: ${parkingArea ? `${parkingArea} sq ft - ${formatCurrency(parkingCost)}` : 'Not included'}`);
  y+=3;
  addLine('ESTIMATE BREAKDOWN',12,true);
  addLine(`Home construction: ${formatCurrency(builtUpCost)}`);
  if(parkingArea)addLine(`Parking construction: ${formatCurrency(parkingCost)}`);
  Object.keys(OPTIONAL_WORK_LABELS).filter(id=>extras[id]).forEach(id=>{
    const label=id==='other'&&otherWorkName?otherWorkName:OPTIONAL_WORK_LABELS[id];
    addLine(`${label}: ${formatCurrency(Math.max(0,Number.parseFloat(extraAmounts[id])||0))}`);
  });
  y+=3;
  addLine(`ESTIMATED PROJECT TOTAL: ${formatCurrency(totalCost)}`,14,true);
  y+=4;
  addLine('This is an indicative estimate based on the selected area, package and optional-work allowances. Final pricing depends on drawings, site conditions, specifications, taxes and the confirmed scope of work.',9);
  pdf.save('creative-design-house-estimate.pdf');
}
