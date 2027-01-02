import { recipeIndex } from "../../dist/recipe-index.js";
import { readCard } from "../lib/card.mjs";

const entries = new Map(recipeIndex.filter(r=>r.name).map(r=>[r.id,r.sources]));
const origins = {
  woks:"https://thewoksoflife.com", maangchi:"https://www.maangchi.com",
  lau:"https://www.madewithlau.com", dooby:"https://doobydobap.com",
  joc:"https://www.justonecookbook.com"
};
const reply = (body,status=200)=>Response.json(body,{status,headers:{
  "Cache-Control":"private, no-store", "X-Content-Type-Options":"nosniff",
  "Cross-Origin-Resource-Policy":"same-origin"
}});

// One reader request for a dish the user opened or planned. Never accept a URL
// or follow redirects to an arbitrary host. Return plain data only to Mise.
export default async request=>{
  if (request.method!=="GET" || request.headers.get("X-Mise-Reader")!=="1" ||
      ![null,"same-origin","none"].includes(request.headers.get("Sec-Fetch-Site"))) {
    return reply({error:"request"},403);
  }
  const params=new URL(request.url).searchParams;
  const id=params.get("id");
  const version=Number(params.get("version") ?? 0);
  const source=Number.isInteger(version) && entries.get(id)?.[version];
  if (!source) return reply({error:"unknown"},404);
  let url=new URL(source.url);
  const signal=AbortSignal.timeout(14000);
  try {
    for (let redirects=0;redirects<3;redirects++) {
      if (url.origin!==origins[source.site]) break;
      const res=await fetch(url,{redirect:"manual",signal,headers:{
        Accept:"text/html", "User-Agent":"MiseRecipeReader/1.0 (+https://mise-cooking-guide.netlify.app)"
      }});
      if (res.status>=300 && res.status<400 && res.headers.has("Location")) {
        url=new URL(res.headers.get("Location"),url);
        continue;
      }
      if (!res.ok || !res.headers.get("content-type")?.includes("text/html")) {
        return reply({error:"publisher",status:res.status},502);
      }
      let size=0;
      const bytes=[];
      for await (const chunk of res.body) {
        size+=chunk.length;
        if (size>6_000_000) return reply({error:"size"},502);
        bytes.push(chunk);
      }
      const data=readCard(Buffer.concat(bytes).toString("utf8"),source.site);
      if (!data.method.length || !data.ingredients.length) return reply({error:"no-card"},422);
      return reply({id,version,source:source.url,...data});
    }
  } catch (err) {
    return reply({error:signal.aborted?"timeout":"unavailable"},502);
  }
  return reply({error:"redirect"},502);
};
