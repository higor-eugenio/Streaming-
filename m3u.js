function guess(n,g,u){const s=(g+' '+n).toLowerCase();
if(/s\d{1,2}\s?e\d{1,3}|temporada|s[ée]ries?\b|\/series\//i.test(s+u))return'Série';
if(/\/movie\/|\.(mp4|mkv|avi)($|\?)/i.test(u)||/filme|movie|cinema|vod/.test(s)&&!/\.(ts|m3u8)($|\?)/i.test(u))return'Filme';
return'Canal'}
function parseM3U(text){const out=[];let m=null;
for(let line of text.split(/\r?\n/)){line=line.trim();
if(line.startsWith('#EXTINF')){const a=k=>(line.match(new RegExp(k+'="([^"]*)"','i'))||[])[1]||'';
const rest=line.replace(/[\w-]+="[^"]*"/g,'');
m={n:rest.slice(rest.indexOf(',')+1).trim()||a('tvg-name')||'Sem nome',c:a('tvg-logo'),g:a('group-title')||'Sem categoria'}}
else if(line&&!line.startsWith('#')&&m){if(/^https?:/i.test(line))out.push({...m,u:line,t:guess(m.n,m.g,line)});m=null}}
return out}
if(typeof module!='undefined')module.exports={parseM3U,guess};
