import type{PromptVariant,ABTrial,PromptRepo}from"./types.js";
export class PromptVersioner{private repo:PromptRepo={name:"",variants:[],trials:[]};
 addVariant(name:string,template:string,version:string):PromptVariant{const vars=(template.match(/\{\{(\w+)\}\}/g)||[]).map(v=>v.slice(2,-2));const v:PromptVariant={name,template,variables:[...new Set(vars)],version,created:Date.now()};this.repo.variants.push(v);return v;}
 getVariant(name:string,version?:string):PromptVariant|undefined{if(version)return this.repo.variants.find(v=>v.name===name&&v.version===version);return[...this.repo.variants].reverse().find(v=>v.name===name);}
 runTrial(a:string,b:string,sa:number,sb:number):ABTrial{const w=sa>sb?a:sb>sa?b:undefined;const diff=Math.abs(sa-sb);const trial:ABTrial={variantA:a,variantB:b,scoreA:sa,scoreB:sb,winner:w,significant:diff>.1,pValue:Math.round((1-diff)*100)/100};this.repo.trials.push(trial);return trial;}
 getTrials():ABTrial[]{return[...this.repo.trials];}
 variantCount():number{return this.repo.variants.length;}
 render(v:PromptVariant,vars:Record<string,string>):string{let r=v.template;for(const k of v.variables)r=r.replace(new RegExp(`\\{\\{${k}\\}\\}`,"g"),vars[k]||`{{${k}}}`);return r;}}