/* PromptParcel spreadsheet worker: parse and extract Excel ranges off the UI thread. */
importScripts('https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js');
const books=new Map();
function csvEscape(value){const s=value==null?'':String(value);return /[",\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}
function rowsToCSV(sheet,startRow,endRow){
 if(!sheet['!ref'])return '[This worksheet is empty.]';
 const bounds=XLSX.utils.decode_range(sheet['!ref']);
 const start=Math.max(bounds.s.r,startRow-1),end=Math.min(bounds.e.r,endRow-1);
 if(start>end)return '[No rows in this range.]';
 const matrix=XLSX.utils.sheet_to_json(sheet,{header:1,range:{s:{r:start,c:bounds.s.c},e:{r:end,c:bounds.e.c}},raw:false,defval:''});
 return matrix.map(row=>row.map(csvEscape).join(',')).join('\n');
}
self.onmessage=event=>{
 const {type,id,buffer,startRow=1,rowCount=1000}=event.data||{};
 try{
  if(type==='parse'){
   const workbook=XLSX.read(buffer,{type:'array',dense:true,cellDates:true});
   books.set(id,workbook);
   const sheets=workbook.SheetNames.map(name=>{
    const sheet=workbook.Sheets[name],range=sheet['!ref']?XLSX.utils.decode_range(sheet['!ref']):{s:{r:0,c:0},e:{r:-1,c:-1}};
    return {name,rows:Math.max(0,range.e.r-range.s.r+1),columns:Math.max(0,range.e.c-range.s.c+1)};
   });
   const text=workbook.SheetNames.map((name,i)=>'WORKSHEET '+(i+1)+': '+name+' (first '+Math.min(1000,sheets[i].rows)+' rows)\n'+rowsToCSV(workbook.Sheets[name],1,1000)).join('\n\n---\n\n');
   self.postMessage({type:'parsed',id,sheets,text});
  }else if(type==='extract'){
   const workbook=books.get(id);
   if(!workbook)throw new Error('This workbook is no longer available. Please upload it again.');
   const start=Math.max(1,Math.floor(Number(startRow)||1)),count=Math.max(1,Math.min(5000,Math.floor(Number(rowCount)||1000))),end=start+count-1;
   const text=workbook.SheetNames.map((name,i)=>{
    const sheet=workbook.Sheets[name],bounds=sheet['!ref']?XLSX.utils.decode_range(sheet['!ref']):{e:{r:-1}};
    const last=Math.min(end,bounds.e.r+1);
    return 'WORKSHEET '+(i+1)+': '+name+' (rows '+start+'–'+Math.max(start,last)+')\n'+rowsToCSV(sheet,start,end);
   }).join('\n\n---\n\n');
   self.postMessage({type:'extracted',id,text,startRow:start,rowCount:count});
  }
 }catch(error){self.postMessage({type:'error',id,message:error.message||'Could not process this workbook.'})}
};