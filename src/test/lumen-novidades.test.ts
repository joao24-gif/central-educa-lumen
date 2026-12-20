import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, it, expect } from 'vitest';
const s=readFileSync('public/lumen.html','utf8');
const book=s.slice(s.indexOf('function recordError('),s.indexOf('function recordStudyErrors('));
const validation=s.slice(s.indexOf('function validateBackup('),s.indexOf('function renderBackup('));
describe('Novidades Lumen',()=>{
 it('registra erros sem duplicar e remove apenas a questão acertada',()=>{
  const c={errorBook:[]};
  runInNewContext(book+`recordError('Matemática','Q','4','3',false);recordError('Matemática','Q','4','2',false);recordError('História','H','Brasil','Portugal',false);`,c);
  expect(c.errorBook).toHaveLength(2);
  runInNewContext(book+`recordError('Matemática','Q','4','4',true);`,c);
  expect(c.errorBook).toEqual([{s:'História',q:'H',m:'Brasil',a:'Portugal'}]);
 });
 it('aceita backup Lumen e rejeita arquivos alheios ou dados inválidos',()=>{
  const validate=runInNewContext(validation+'validateBackup') as (b:unknown)=>unknown;
  const data={'lumen:uid':'u123','lumen:ai:threads':'[]'};
  expect(validate({format:'lumen-backup',version:1,data})).toEqual(data);
  expect(()=>validate({format:'outro',version:1,data})).toThrow();
  expect(()=>validate({format:'lumen-backup',version:1,data:{...data,other:'{}'}})).toThrow();
  expect(()=>validate({format:'lumen-backup',version:1,data:{...data,'lumen:ai:threads':'invalid'}})).toThrow();
 });
});
