const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const code = fs.readFileSync(path.join(__dirname,'app.js'),'utf8');

test('initial and clickable portfolio filters synchronize cards, pressed state, and status',()=>{
  function fake(key,val) {
    return {
      dataset:{[key]:val},
      props:{},
      setAttribute(key, val){this.props[key]=val;},
      addEventListener(key,fn){this[key]=fn;}
    };
  }
  const buttons=['all','web','cli'].map(value=>fake('filter',value));
  const cards=['web','web','cli','cli'].map(value=>fake('category',value));
  const message={textContent:''};
  const document={
    querySelector(){return message;},
    querySelectorAll(selector){return selector==='[data-filter]'?buttons:cards;}
  };
  vm.runInNewContext(code,{document});
  assert.equal(message.textContent,'4 projects shown');
  assert.deepEqual(cards.map(c=>c.hidden),[false,false,false,false]);
  buttons[2].click();
  assert.deepEqual(cards.map(c=>c.hidden),[true,true,false,false]);
  assert.deepEqual(buttons.map(b=>b.props['aria-pressed']),['false','false','true']);
  assert.equal(message.textContent,'2 projects shown');
  buttons[1].click();
  assert.deepEqual(cards.map(c=>c.hidden),[false,false,true,true]);
});
