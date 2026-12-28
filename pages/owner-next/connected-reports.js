import { escape, stats, table } from './ui.js';
const money = n => Number.isSafeInteger(n) ? new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n/100) : 'Unavailable';
export function reportEvidence(data){
 const evidence=data?.salesEvidence;
 if(data?.ok!==true || !evidence || !Array.isArray(evidence.rows) || !evidence.totals || !evidence.rows.every(r=>typeof r.period==='string'&&Number.isSafeInteger(r.net_sales_cents)&&Number.isSafeInteger(r.sales))) return null;
 return evidence;
}
export async function connectedReports(main,api){
 main.innerHTML='<h1>Reports</h1><section class="card card-body"><h2>Actual business reporting</h2><p>Historical tests are excluded. New sales, balances and profit cannot be verified separately yet.</p>'+stats([['Net sales','Unavailable','chart-bar'],['Collected','Unavailable','wallet'],['Operating profit','Unavailable','chart-bar']])+'</section>';

 const section=document.createElement('section');
 section.className='card card-body mt-3';
 section.textContent='Checking historical order classification…';
 main.append(section);
 try{
   const records=await api.directory();
   const tests=records.filter(o=>o.isTest===true);
   section.innerHTML='<h2>Order history excluded from financial reporting</h2><p>Historical transactions were tests. The order system only marks some records explicitly. Unclassified records are excluded too.</p>'+
     table(['Order classification','Requests'],[['Marked test',tests.length],['Unclassified',records.length-tests.length]])+
     (tests.length?table(['Test order','Date received','Stage'],tests.map(o=>[escape(o.reference||o.id),escape(o.createdAt),escape(o.stage)])):'')+
     '<p>Verified sales data is unavailable. Order estimates are not receipts.</p>';
 }catch{section.textContent='Order classification unavailable.'}
}
