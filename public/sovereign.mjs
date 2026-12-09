// Fictional signals only. No sensor, network, or model API calls.
export const SCOPE = "fictional-acoustic-comparison";
export const TTL = 5 * 60 * 1000;
const samples = [[.1,.2,.5,.8,.9],[.2,.8,.2,.8,.2],[.9,.8,.5,.2,.1]];
export function permit(grant, operation, now = Date.now()) {
  return Boolean(grant && grant.scope === SCOPE && grant.expires > now &&
    !grant.revoked && operation === "local-compare");
}
export function compare(index) {
  if (!Number.isInteger(index) || !samples[index]) throw new Error("Invalid fictional sample");
  const input=samples[index];
  return samples.map((reference,i)=>({sample:i, distance: Math.sqrt(reference.reduce((sum,v,j)=>sum+(v-input[j])**2,0)/input.length)}))
    .sort((a,b)=>a.distance-b.distance||a.sample-b.sample);
}
async function hash(value) {
  const bytes = await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(value)));
  return Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,"0")).join("");
}
export async function append(events, fields) {
  const {hash:ignored,...rest}=fields;
  const payload={...rest,sequence:events.length+1,previous:events.at(-1)?.hash??"GENESIS"};
  return {...payload,hash:await hash(payload)};
}
export async function verify(events) {
  if (!Array.isArray(events)) return false;
  let previous="GENESIS";
  for (let i=0;i<events.length;i++) {
    const {hash:digest,...payload}=events[i];
    if(payload.sequence!==i+1||payload.previous!==previous||await hash(payload)!==digest)return false;
    previous=digest;
  }
  return true;
}
