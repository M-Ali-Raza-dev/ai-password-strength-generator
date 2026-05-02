function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1500);}
function copy(text){navigator.clipboard.writeText(text).then(()=>toast('Copied!'));}
const WORDS = ['apple','river','cloud','tiger','copper','silver','willow','onyx','phoenix','meadow','quartz','garnet','crimson','indigo','marble','spark','thunder','velvet','horizon','nebula','orchid','oasis','jungle','mango','ember','glacier','harvest','ivory','jasper','kestrel','lantern','mosaic','nimbus','pebble','raven','sapphire','tundra','umbra','violet','wisp','zephyr'];
function score(p){ let s=0; if(p.length>=8)s++; if(p.length>=12)s++; if(p.length>=16)s++; if(/[A-Z]/.test(p))s++; if(/[0-9]/.test(p))s++; if(/[^A-Za-z0-9]/.test(p))s++; return Math.min(s,6); }
document.getElementById('go').onclick = () => {
  const type = document.getElementById('type').value;
  const len = +document.getElementById('len').value;
  let p;
  if (type === 'pwd') {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#\$%^&*';
    p = Array.from(crypto.getRandomValues(new Uint32Array(len))).map(n => chars[n % chars.length]).join('');
  } else {
    const arr = crypto.getRandomValues(new Uint32Array(len));
    p = Array.from(arr).map(n => WORDS[n % WORDS.length]).join('-');
  }
  document.getElementById('out').textContent = p;
  const s = score(p);
  document.getElementById('bar').style.width = (s/6*100)+'%';
  const labels = ['Very weak','Weak','Fair','Good','Strong','Very strong','Excellent'];
  document.getElementById('label').textContent = labels[s];
};