'use strict';
module.exports=function(app,guard,{store,logs,logChannel}){
if(!logs||!logChannel)return;
function read(g){const c=store.get(g.id);return {enabled:c.logEnabled??!!c.logChannelId,channel:c.logChannelId||'',events:logs.selectedLogs(c)}}
app.get('/api/logs',guard(async(req,res)=>{const g=req.ctx.guild;await g.channels.fetch();res.json({config:read(g),categories:logs.categories,channels:[...g.channels.cache.values()].filter(c=>logChannel(g,c.id)).map(c=>({id:c.id,name:c.name}))})}));
app.post('/api/logs',guard(async(req,res)=>{const g=req.ctx.guild,{enabled,channel,events}=req.body;if(typeof enabled!=='boolean'||typeof channel!=='string'||!Array.isArray(events)||events.length>logs.ids.length||events.some(e=>!logs.ids.includes(e))||new Set(events).size!==events.length)throw Error('Configuração de logs inválida');if(enabled&&(!channel||!events.length))throw Error('Selecione um canal privado e pelo menos um evento');if(channel&&enabled){await g.channels.fetch();if(!logChannel(g,channel))throw Error('Canal privado indisponível ou sem permissões');}store.set(g.id,{...store.get(g.id),logEnabled:enabled,logChannelId:channel||null,logEvents:events});res.json(read(g))}));
};