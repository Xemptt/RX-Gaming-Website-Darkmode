const { test } = require("node:test");
const assert = require("node:assert/strict");
const { loadTs } = require("./load-ts.cjs");
const {readJsonBody,clientIp,checkoutOrigin}=loadTs("lib/request.ts");
test("ATM10 previews are separate from published products and follow each Tebex ID",async()=>{
  const oldFetch=global.fetch;
  const oldToken=process.env.TEBEX_PUBLIC_TOKEN;
  try {
    process.env.TEBEX_PUBLIC_TOKEN="test-only-token";
    const atm={id:3530306,name:"ATM10 To the Sky",slug:"atm10-to-the-sky",packages:[]};
    const item=(id,name,total_price=8)=>({id,name,total_price,currency:"GBP"});
    const categories=[
      atm,
      {name:"RLCraft",packages:[item(12,"Warlord")]},
      {name:"Insanecraft",packages:[item(13,"Extreme")]},
      {name:"NETWORK SUBSCRIPTIONS",packages:[item(14,"SUPPORTER")]},
    ];
    global.fetch=async()=>Response.json({data:categories});
    const {GET}=loadTs("app/api/tebex/catalog/route.ts",{"next/server":{NextResponse:Response}});
    const catalog=async (realm="")=>{
      const res=await GET(new Request("https://example.test/api/tebex/catalog"+(realm?"?realm="+realm:"")));
      assert.equal(res.status,200);
      return (await res.json()).products;
    };
    const {storeSections}=loadTs("lib/atm-packages.ts");
    const sections=async()=>storeSections(await catalog("atm10-tts"), "atm10-tts");
    const initial=await sections();
    assert.deepEqual(initial.packages,[]);
    assert.deepEqual(initial.network.map(p=>p.id),["14"]);
    assert.deepEqual(initial.previews.map(p=>[p.id,p.name,p.price]),[
      ["7894753","Bronze Donator",5],["7894758","Silver Donator",10],
      ["7894761","Gold Donator",20],["7894763","VIP",30],
    ]);
    assert.deepEqual((await catalog()).map(p=>p.id),["12","13","14"]);

    atm.packages.push({...item(7894758,"Silver Donator",12),disable_quantity:true,description:"Live perks",image:"https://example.test/silver.png"});
    const partial=await sections();
    assert.equal(partial.packages.length,1);
    assert.equal(partial.packages[0].price,12);
    assert.equal(partial.packages[0].disableQuantity,true);
    assert.equal(partial.packages[0].description,"Live perks");
    assert.equal(partial.packages[0].img,"/ranks/atm10-tts/rank-silver.webp");
    assert.equal((await catalog()).find(p=>p.id==="7894758").img,partial.packages[0].img);
    assert.deepEqual(partial.previews.map(p=>p.id),["7894753","7894761","7894763"]);
    atm.packages.push(item(7894753,"Bronze Donator"),item(7894761,"Gold Donator"),item(7894763,"VIP"),item(15,"New bundle"));
    categories.push({name:"Ranks",parent:{name:"All the Mods 10 TTS"},packages:[item(16,"Survival")]});
    const live=await sections();
    assert.equal(live.previews.length,0);
    assert.deepEqual(live.packages.map(p=>p.id),["7894758","7894753","7894761","7894763","15","16"]);
    assert.deepEqual((await catalog("rlcraft")).map(p=>p.id),["12","14"]);
    assert.deepEqual((await catalog("insanecraft")).map(p=>p.id),["13","14"]);
    atm.packages=[];
    assert.equal((await sections()).previews.length,4);
  } finally {
    global.fetch=oldFetch;
    if(oldToken===undefined)delete process.env.TEBEX_PUBLIC_TOKEN;else process.env.TEBEX_PUBLIC_TOKEN=oldToken;
  }
});
test("the other stores group network supporters separately without ATM previews", () => {
  const { storeSections } = loadTs("lib/atm-packages.ts");
  const supporter = { id: "14", mode: "all" };
  for (const [realm, mode] of [["rlcraft", "survival"], ["insanecraft", "anarchy"]]) {
    const rank = { id: "12", mode };
    assert.deepEqual(storeSections([rank, supporter], realm), {
      packages: [rank], network: [supporter], previews: [],
    });
    assert.deepEqual(storeSections([supporter], realm), {
      packages: [], network: [supporter], previews: [],
    });
  }
});
test("catalog endpoint provides current full cart catalog and rejects invalid realm filters", async () => {
  let fullRequests = 0;
  let realmRequests = 0;
  const { GET } = loadTs("app/api/tebex/catalog/route.ts", {
    "next/server": { NextResponse: Response },
    "@/lib/tebex": {
      fetchCatalog: async signal => { assert.ok(signal instanceof AbortSignal); fullRequests++; return [{ id: "123", price: 4 }]; },
      fetchTebexProducts: async mode => { realmRequests++; assert.equal(mode, "survival"); return [{ id: "124" }]; },
    },
  });
  const full = await GET(new Request("https://example.test/api/tebex/catalog"));
  assert.equal(full.status, 200);
  assert.deepEqual((await full.json()).products, [{ id: "123", price: 4 }]);
  assert.equal((await GET(new Request("https://example.test/api/tebex/catalog?realm=rlcraft"))).status, 200);
  for (const realm of ["", "unknown"]) {
    assert.equal((await GET(new Request(`https://example.test/api/tebex/catalog?realm=${realm}`))).status, 400);
  }
  assert.equal(fullRequests, 1);
  assert.equal(realmRequests, 1);
});
test("checkout uses the browser host and configured deployment origin without trusting forwarded hosts",()=>{
  const previous=process.env.SITE_URL;
  try {
    delete process.env.SITE_URL;
    const req=new Request("http://localhost:3000/api/tebex/checkout",{headers:{host:"127.0.0.1:3000","x-forwarded-host":"evil.test"}});
    assert.equal(checkoutOrigin(req),"http://127.0.0.1:3000");
    assert.equal(checkoutOrigin(new Request("http://localhost",{headers:{host:"localhost@evil.test"}})),null);
    process.env.SITE_URL="https://site.rx-gaming.online";
    assert.equal(checkoutOrigin(req),"https://site.rx-gaming.online");
    process.env.SITE_URL="invalid";assert.equal(checkoutOrigin(req),null);
  } finally {if(previous===undefined)delete process.env.SITE_URL;else process.env.SITE_URL=previous;}
});
test("request body cap rejects streamed bytes before buffering the entire upload",async()=>{
  let cancelled=false;
  const stream=new ReadableStream({pull(controller){controller.enqueue(new Uint8Array(6000));},cancel(){cancelled=true;}});
  const request=new Request("http://localhost",{method:"POST",body:stream,duplex:"half"});
  await assert.rejects(readJsonBody(request,new AbortController().signal),error=>error.status===413);
  assert.equal(cancelled,true);
});
test("request body reader stops on cancellation and handles malformed JSON",async()=>{
  await assert.rejects(readJsonBody(new Request("http://localhost",{method:"POST",body:"{"}),new AbortController().signal),error=>error.status===400);
  const controller=new AbortController();
  const stream=new ReadableStream({});
  const promise=readJsonBody(new Request("http://localhost",{method:"POST",body:stream,duplex:"half"}),controller.signal);
  controller.abort();
  await assert.rejects(promise);
});
test("client IP is accepted only from explicitly trusted deployment headers",()=>{
  const oldVercel=process.env.VERCEL;const oldHeader=process.env.TEBEX_CLIENT_IP_HEADER;
  try{
    delete process.env.VERCEL;delete process.env.TEBEX_CLIENT_IP_HEADER;
    const req=new Request("http://localhost",{headers:{"x-forwarded-for":"203.0.113.2","x-vercel-forwarded-for":"203.0.113.3"}});
    assert.equal(clientIp(req),null);
    process.env.VERCEL="1";assert.equal(clientIp(req),"203.0.113.3");
    delete process.env.VERCEL;process.env.TEBEX_CLIENT_IP_HEADER="x-forwarded-for";assert.equal(clientIp(req),"203.0.113.2");
    assert.equal(clientIp(new Request("http://localhost",{headers:{"x-forwarded-for":"203.0.113.1, 203.0.113.2"}})),null);
  }finally{if(oldVercel===undefined)delete process.env.VERCEL;else process.env.VERCEL=oldVercel;if(oldHeader===undefined)delete process.env.TEBEX_CLIENT_IP_HEADER;else process.env.TEBEX_CLIENT_IP_HEADER=oldHeader;}
});
test("realm categories override ambiguous package names and live currency is retained",async()=>{
  const oldFetch=global.fetch;const oldToken=process.env.TEBEX_PUBLIC_TOKEN;
  try{
    process.env.TEBEX_PUBLIC_TOKEN="test-only-token";
    global.fetch=async url=>{
      assert.match(url,/^https:\/\/headless.tebex.io\/api\/accounts\/test-only-token\/categories\?includePackages=1$/);
      return Response.json({data:[{name:"Insane ranks",parent:{name:"RLCraft"},packages:[{id:1,name:"Insane Rank",total_price:5,currency:"GBP"}]},{name:"Packages",parent:{name:"Insanecraft"},packages:[{id:2,name:"Survival Bundle",total_price:8,currency:"GBP"}]},{name:"Other",parent:{name:"RLCraft"},packages:[{id:3,name:"🐉 Dragonborn",total_price:12,currency:"GBP"}]},{name:"Ranks",parent:{name:"Insanecraft"},packages:[{id:4,name:"🔵 Extreme",total_price:5,currency:"GBP"},{id:5,name:"🟣 Mental",total_price:10,currency:"GBP"},{id:6,name:"🟤 Loony",total_price:20,currency:"GBP"},{id:7,name:"🔴 Nutty",total_price:30,currency:"GBP"},{id:8,name:"🟠 Crazy",total_price:40,currency:"GBP"},{id:9,name:"🟡 Insane",total_price:50,currency:"GBP"}]}]});
    };
    const {fetchTebexProducts}=loadTs("lib/tebex.ts");
    const rl=await fetchTebexProducts("rlcraft");assert.deepEqual(rl.map(p=>p.id),["1","3"]);assert.equal(rl[0].currency,"GBP");assert.equal(rl[1].img,"/ranks/rlcraft/rank-dragonborn.webp");
    const ic=await fetchTebexProducts("insanecraft");assert.deepEqual(ic.map(p=>p.id),["2","4","5","6","7","8","9"]);
    const expectedRewards=[
      ["5 homes","/kit extreme","/hat","/workbench","May join private betas and whitelisted servers"],
      ["Includes everything from Extreme, plus:","6 homes total","3 PlayerVaultsX vaults total","/enderchest"],
      ["Includes everything from Extreme and Mental, plus:","7 homes total","4 PlayerVaultsX vaults total","/nick"],
      ["Includes everything from Extreme, Mental and Loony, plus:","8 homes total","5 PlayerVaultsX vaults total","/repair","/feed"],
      ["Includes everything from Extreme, Mental, Loony and Nutty, plus:","11 homes total","6 PlayerVaultsX vaults total","/heal"],
      ["Includes everything from Extreme, Mental, Loony, Nutty and Crazy, plus:","13 homes total","7 PlayerVaultsX vaults total","/fly"],
    ];
    for (const [index,benefits] of expectedRewards.entries()) for (const benefit of benefits) assert.ok(ic[index+1].description.includes(benefit),`${ic[index+1].name} includes ${benefit}`);
    global.fetch=async()=>new Response("{}",{status:503});
    await assert.rejects(fetchTebexProducts("rlcraft"));
  }finally{global.fetch=oldFetch;if(oldToken===undefined)delete process.env.TEBEX_PUBLIC_TOKEN;else process.env.TEBEX_PUBLIC_TOKEN=oldToken;}
});

