const {test}=require("node:test");
const assert=require("node:assert/strict");
const {loadTs}=require("./load-ts.cjs");
test("ATM10 TTS status uses its configured port without exposing a new Tebex realm",async()=>{
  const oldFetch=global.fetch;
  try{
    global.fetch=async url=>{
      assert.equal(url,"https://api.mcsrvstat.us/3/play.rx-gaming.online%3A25569");
      return Response.json({online:true,players:{online:3,max:30}});
    };
    const {GET}=loadTs("app/api/server-status/route.ts");
    const response=await GET(new Request("http://localhost/api/server-status?server=atm10-tts"));
    assert.equal(response.status,200);
    assert.deepEqual(await response.json(),{online:true,playersOnline:3,maxPlayers:30,playerNames:[]});
    const {GET:catalog}=loadTs("app/api/tebex/catalog/route.ts");
    assert.equal((await catalog(new Request("http://localhost/api/tebex/catalog?realm=atm10-tts"))).status,400);
  }finally{global.fetch=oldFetch;}
});
test("status only queries configured addresses, preserves ports and caches simultaneous requests",async()=>{
  const oldFetch=global.fetch;let calls=0;
  try{
    global.fetch=async url=>{calls++;assert.equal(url,"https://api.mcsrvstat.us/3/mc.biccys.uk%3A25567");return Response.json({online:true,players:{online:2,max:20}});};
    const {GET}=loadTs("app/api/server-status/route.ts");
    assert.equal((await GET(new Request("http://localhost/api/server-status?server=evil.test"))).status,400);assert.equal(calls,0);
    const responses=await Promise.all([1,2].map(()=>GET(new Request("http://localhost/api/server-status?server=insanecraft"))));
    assert.equal(calls,1);assert.deepEqual(await responses[0].json(),{online:true,playersOnline:2,maxPlayers:20,playerNames:[]});
  }finally{global.fetch=oldFetch;}
});
test("status distinguishes offline realms from upstream failures and malformed counts",async()=>{
  const oldFetch=global.fetch;
  try{
    for(const [response,expected] of [[Response.json({online:false}),{online:false}],[new Response("",{status:503}),{online:null}],[Response.json({online:true,players:{online:-1,max:20}}),{online:null}]]){
      global.fetch=async()=>response;
      const {GET}=loadTs("app/api/server-status/route.ts");
      assert.deepEqual(await (await GET(new Request("http://localhost/api/server-status?server=rlcraft"))).json(),expected);
    }
  }finally{global.fetch=oldFetch;}
});
test("player names are validated, deduplicated and returned without UUIDs or markup",async()=>{
  const oldFetch=global.fetch;
  try{
    global.fetch=async()=>Response.json({online:true,players:{online:4,max:20,list:[
      {name:"Bob",uuid:"not-for-the-client"},{name:"Alice"},{name:"bob"},{name:"_Xempt__"},
      {name:"<img onerror=x>"},{name:"§aStaff"},{name:"too_long_for_java_name"},{name:"Click here"},{name:123},null,"Player",
    ]}});
    const {GET}=loadTs("app/api/server-status/route.ts");
    const data=await (await GET(new Request("http://localhost/api/server-status?server=insanecraft"))).json();
    assert.deepEqual([...data.playerNames].sort(),["Alice","Bob","_Xempt__"].sort());
    assert.equal(data.playersOnline,4);
    assert.equal(JSON.stringify(data).includes("uuid"),false);
  }finally{global.fetch=oldFetch;}
});
test("missing or malformed name lists retain the online count, while empty and offline servers clear names",async()=>{
  const oldFetch=global.fetch;
  try{
    for(const [upstream,expected] of [
      [{online:true,players:{online:2,max:20}},{online:true,playersOnline:2,maxPlayers:20,playerNames:[]}],
      [{online:true,players:{online:2,max:20,list:"invalid"}},{online:true,playersOnline:2,maxPlayers:20,playerNames:[]}],
      [{online:true,players:{online:0,max:20,list:[{name:"OldPlayer"}]}},{online:true,playersOnline:0,maxPlayers:20,playerNames:[]}],
      [{online:false,players:{online:1,max:20,list:[{name:"OldPlayer"}]}},{online:false}],
    ]){
      global.fetch=async()=>Response.json(upstream);
      const {GET}=loadTs("app/api/server-status/route.ts");
      assert.deepEqual(await (await GET(new Request("http://localhost/api/server-status?server=rlcraft"))).json(),expected);
    }
  }finally{global.fetch=oldFetch;}
});
test("the name list is bounded by the reported online count and a response limit",async()=>{
  const oldFetch=global.fetch;
  try{
    for(const [online,expectedLength] of [[1,1],[500,100]]){
      global.fetch=async()=>Response.json({online:true,players:{online,max:500,list:Array.from({length:200},(_,i)=>({name:`Player${i}`}))}});
      const {GET}=loadTs("app/api/server-status/route.ts");
      const data=await (await GET(new Request("http://localhost/api/server-status?server=atm10-tts"))).json();
      assert.equal(data.playerNames.length,expectedLength);
    }
  }finally{global.fetch=oldFetch;}
});
