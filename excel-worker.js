/* PromptParcel spreadsheet worker. Excel parsing stays off the main UI thread. */
importScripts('https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js');
const books=new Map();
function toCSV(sheet,startRow,endRow){
 const ref=sheet['!ref'];
 if(!ref)return '[This worksheet is empty.]';
 const bounds=XLSX.utils.decode_range(ref);
 const s={r:Math.max(0,startRow-1),c:bounds.s.c};
 const e={r:Math.min(bounds.e.r,endRow-1),c:bounds.e.c};
 if(s.r>bounds.e.r||s.r>e.r)return '[No rows in this range.]';
 return XLSX.utils.sheet_to_csv(sheet,{range:{s,e},blankrows:false});
}
self.onmessage=async event=>{
 const {type,id,buffer,startRow=1,rowCount=1000}=event.data||{};
 try{
  if(type==='parse'){
   const workbook=XLSX.read(buffer,{type:'array',dense:true,cellDates:true});
   books.set(id,workbook);
   const sheets=workbook.SheetNames.map(name=>{
    const sheet=workbook.Sheets[name];
    const range=sheet['!ref']?XLSX.utils.decode_range(sheet['!ref']):{s:{r:0,c:0},e:{r:-1,c:-1}};
    return {name,rows:Math.max(0,range.e.r-range.s.r+1),columns:Math.max(0,range.e.c-range.s.c+1)};
   });
   const text=workbook.SheetNames.map((name,i)=>{
    const sheet=workbook.Sheets[name];
    return 'WORKSHEET '+(i+1)+': '+name+'\n'+toCSV(sheet,1,Math.min(1000,sheets[i].rows));
   }).join('\n\n---\n\n');
   self.postMessage({type:'parsed',id,sheets,text,initialRows:1000});
  }else if(type==='extract'){
   const workbook=books.get(id);
   if(!workbook)throw new Error('This workbook is no longer available. Please upload it again.');
   const count=Math.max(1,Math.min(5000,Number(rowCount)||1000));
   const endRow=Number(startRow)+count-1;
   const text=workbook.SheetNames.map((name,i)=>{
    const sheet=workbook.Sheets[name];
    const range=sheet['!ref']?XLSX.utils.decode_range(sheet['!ref']):{e:{r:-1}};
    const last=Math.min(endRow,range.e.r+1);
    return 'WORKSHEET '+(i+1)+': '+name+' (rows '+startRow+'–'+Math.max(startRow,last)+')\n'+toCSV(sheet,Number(startRow),last);
   }).join('\n\n---\n\n');
   self.postMessage({type:'extracted',id,text,startRow,rowCount:count});
  }
 }catch(error){self.postMessage({type:'error',id,message:error.message||'Could not process this workbook.'})}
};