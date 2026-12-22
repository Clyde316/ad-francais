// Conjugueur : les temps simples viennent des gabarits de dico.js, les temps composés de l'auxiliaire.
const AIS = ['ais','ais','ait','ions','iez','aient'], AI = ['ai','as','a','ons','ez','ont'];
const PS = {a:['ai','as','a','âmes','âtes','èrent'], i:['is','is','it','îmes','îtes','irent'], u:['us','us','ut','ûmes','ûtes','urent'], 'û':['ûs','ûs','ût','ûmes','ûtes','ûrent'], 'ï':['ïs','ïs','ït','ïmes','ïtes','ïrent'], in:['ins','ins','int','înmes','întes','inrent']};
const SI = {a:['asse','asses','ât','assions','assiez','assent'], i:['isse','isses','ît','issions','issiez','issent'], u:['usse','usses','ût','ussions','ussiez','ussent'], 'û':['ûs','ûs','ût','ûmes','ûtes','ûrent'], 'ï':['ïs','ïs','ït','ïmes','ïtes','ïrent'], 'û':['ûsse','ûsses','ût','ûssions','ûssiez','ûssent'], 'ï':['ïsse','ïsses','ït','ïssions','ïssiez','ïssent'], in:['insse','insses','înt','inssions','inssiez','inssent']};
const COMP = {pc:'pr', pq:'im', fa:'fu', cp:'co', sp:'sj', pa:'ps', sq:'si'};
const VOY = /^[aeiouéèêâîôûh]/i;
const GAB_DE = {}, RAD = {};
for (const t in GABARITS) for (const r of RADICAUX[t].split(' ')) { const v = r + t.split(':')[1]; GAB_DE[v] = t; RAD[v] = r; }
const simple = v => v.replace(/^(se |s')/, ''), isRefl = v => v !== simple(v);
const refl = v => (VOY.test(v) && !H_ASPIRE.has(v) ? "s'" : 'se ') + v;
const VERBS = [...Object.keys(GAB_DE).filter(v => !PRONOM.includes(v)), ...PRONOM.map(refl), ...PRONOM2.map(refl)].sort((a, b) => simple(a).localeCompare(simple(b), 'fr') || a.length - b.length);
const spec = v => GABARITS[GAB_DE[simple(v)]].replaceAll('~', RAD[simple(v)]).split('|');
const auxDe = v => isRefl(v) || ETRE.has(v) ? 'être' : 'avoir';
// Orthographe : mange+ions → mangions, commenç+ions → commencions
const join = (s, e) => /^[eiîè]/.test(e) ? s.replace(/ge$/, 'g').replace(/ç$/, 'c') + e : s + e;
const list = s => s === '-' ? null : s.split(' ').map(x => x === '-' ? null : x);
function base(v, k) { // temps simples, sans pronom ; null = forme ou temps inexistant
  const [ , pr, fu, ps, sj, ip, , im] = spec(v), P = list(pr), [ty, ra] = ps.split(':');
  let r = null;
  if (k === 'pr') r = P;
  if (k === 'im' && im !== '-') r = AIS.map(e => join(im, e));
  if (k === 'fu' && fu !== '-') r = AI.map(e => fu + e);
  if (k === 'co' && fu !== '-') r = AIS.map(e => fu + e);
  if (k === 'ps' && ra) r = PS[ty].map(e => ty === 'a' ? join(ra, e) : ra + e);
  if (k === 'si' && ra) r = SI[ty].map(e => ra + e);
  if (k === 'sj') r = list(sj);
  if (k === 'ip') return IL.has(v) ? null : list(ip);
  if (r && IL.has(v)) return r.map((x, i) => i === 2 ? x : null);
  return r && !P[0] ? r.map((x, i) => P[i] ? x : null) : r;
}
const REF = ['me','te','se','nous','vous','se'];
// Accord : parti(e)s ; un participe en -s reste invariable au masculin pluriel : assis(es)
const accord = (pp, i) => pp + (/s$/.test(pp) ? ['(e)','(e)','(e)','(es)','(e)(s)','(es)'] : ['(e)','(e)','(e)','(e)s','(e)(s)','(e)s'])[i];
const el = (w, next, asp) => VOY.test(next) && !asp ? w.slice(0, -1) + "'" : w + ' ';
function conj(v, k) { // → [[pronom, forme]] ou null
  const s = spec(v), pp = s[0], pt = s[6], aux = auxDe(v), refl = isRefl(v), inf = simple(v), one = IL.has(v), asp = H_ASPIRE.has(inf);
  const part = i => aux === 'être' ? accord(pp, i) : pp;
  if (pp === '-' && (COMP[k] || k === 'ia' || k === 'su')) return null;
  if (k === 'nf') return [['présent', v], ...(pp === '-' ? [] : [['passé', (refl ? "s'" : '') + aux + ' ' + part(4)]])];
  if (k === 'ge') { const g = refl && pt !== '-' ? el('se', pt, asp) + pt : pt;
    return [...(pt === '-' ? [] : [['participe présent', g], ['gérondif', 'en ' + g]]), ...(pp === '-' ? [] : [['participe passé', pp]])]; }
  if (k === 'ip') { const b = base(v, 'ip'); return b && b.map((f, i) => f && [['tu','nous','vous'][i], refl ? f + ['-toi','-nous','-vous'][i] : f]).filter(Boolean); }
  if (k === 'ia') { if (refl || !base(v, 'ip')) return null; return base(aux, 'ip').map((f, i) => [['tu','nous','vous'][i], f + ' ' + part([1,3,4][i])]); }
  let f;
  if (COMP[k]) f = base(aux, COMP[k]).map((a, i) => a + ' ' + part(i));
  else if (k === 'su') { if (refl) return null; const m = aux === 'être' ? 'été' : 'eu'; f = base('avoir', 'pr').map((a, i) => a + ' ' + m + ' ' + part(i)); }
  else if (k === 'fp') f = base('aller', 'pr').map((a, i) => a + ' ' + (refl ? el(REF[i], i === 3 || i === 4 ? '-' : inf, asp) : '') + inf);
  else if (k === 're') f = base('venir', 'pr').map((a, i) => a + ' ' + (refl ? 'de ' + el(REF[i], i === 3 || i === 4 ? '-' : inf, asp) : el('de', inf, asp)) + inf);
  else f = base(v, k);
  if (!f) return null;
  if (one) f = f.map((x, i) => i === 2 && x ? x.replace('(e)', '') : null);
  const q = 'sj si sp sq'.split(' ').includes(k);
  return f.map((x, i) => { if (!x) return null;
    let p = ['je','tu', one ? 'il' : 'il, elle, on','nous','vous','ils, elles'][i];
    if (refl && k !== 'fp' && k !== 're') x = (i === 3 || i === 4 ? REF[i] + ' ' : el(REF[i], x, asp && !COMP[k])) + x;
    if (i === 0 && VOY.test(x) && !(asp && !COMP[k] && k !== 'su')) p = "j'";
    if (q) p = (i === 2 || i === 5 ? "qu'" : 'que ') + p;
    return [p, x]; }).filter(Boolean);
}
